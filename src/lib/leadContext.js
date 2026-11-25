// Where a lead comes from: approximate location plus the link or site that
// brought the visitor here. Attached to every form submission.

const KEY = "lead-source";
const UTM = ["utm_source", "utm_medium", "utm_campaign"];

const clean = (v) => String(v || "").replace(/\s+/g, " ").trim().slice(0, 120);

function readSource() {
  const params = new URLSearchParams(window.location.search);
  const utm = UTM.map((k) => clean(params.get(k))).filter(Boolean).join(" / ");
  let referrer = "";
  try {
    const host = document.referrer ? new URL(document.referrer).hostname : "";
    if (host && host !== window.location.hostname) referrer = host.replace(/^www\./, "");
  } catch { /* malformed referrer */ }

  let source = utm || referrer;
  if (!source && params.has("fbclid")) source = "facebook";
  if (!source && params.has("gclid")) source = "google ads";
  return { source: source || "direct", landing: window.location.pathname };
}

// Remember the first page of the visit; call once on startup.
let first = null;
export function captureSource() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY));
    if (saved) {
      first = saved;
      return;
    }
  } catch { /* storage blocked or unreadable */ }
  first = readSource();
  try {
    sessionStorage.setItem(KEY, JSON.stringify(first));
  } catch { /* storage blocked */ }
}

// Never blocks a lead: gives up quickly and returns null on any problem.
async function getGeo() {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 2500);
  try {
    const res = await fetch("/api/geo", { signal: ctrl.signal, cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function leadContextLines(values = {}) {
  const geo = await getGeo();
  const join = (parts) => parts.map(clean).filter(Boolean).join(", ");
  const typed = join([values.city, values.state, values.zip]);
  const approx = geo ? join([geo.city, geo.region, geo.zip, geo.country]) : "";
  const src = first || readSource();
  return [
    `📍 Customer location: ${typed || "not entered"}`,
    `🌐 Location by internet (approx.): ${approx || "unknown"}`,
    `🔗 Came from: ${src.source}`,
    `➡️ First page: ${src.landing}`,
    `📄 Form page: ${window.location.pathname}`,
  ];
}
