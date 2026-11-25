// Vite plugin: after the build, writes one HTML file per page with its own
// title, description, share image and structured data, plus an up-to-date
// sitemap. Facebook, Telegram and other link previews do not run JavaScript,
// so without this every shared car link would show the same generic preview.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { ORIGIN, SITE, absUrl, dealerSchema, vehicleSchema } from "../src/lib/seo.js";

// Titles and descriptions mirror the <Layout> props of each page.
const PAGES = [
  ["/", "Used Cars for Sale in Knoxville, TN", "Premium used cars in Knoxville, TN. Browse inventory, schedule a test drive, trade-in, and apply for financing online at US Star Auto Sale."],
  ["/inventory", "Vehicle Inventory", "Browse our full inventory of premium used cars in Knoxville, TN. Filter by make, model, price, mileage and more."],
  ["/financing", "Get Pre‑Approved Online", "Apply for auto financing online at US Star Auto Sale. Fast response, all credit welcome — good, bad, or no credit."],
  ["/tradein", "Trade‑In Your Vehicle", "Get a fast trade-in estimate at US Star Auto Sale in Knoxville, TN."],
  ["/testdrive", "Schedule a Test Drive", "Book a test drive at US Star Auto Sale in Knoxville, TN. Pick a date and time and we'll confirm quickly."],
  ["/contact", "Contact Us", "Contact US Star Auto Sale in Knoxville, TN. Call, text, email, or send us a message — we usually reply in under an hour."],
  ["/credit-application", "Credit Application", "Apply for auto financing online — fast, secure, and no obligation. Most applicants get a response the same day."],
];

const esc = (s) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const ld = (id, data) =>
  `<script type="application/ld+json" id="${id}">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

function render(template, { path, title, description, image, vehicle }) {
  const full = `${title} | ${SITE}`;
  const url = ORIGIN + path;
  const head = [
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:title" content="${esc(full)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(absUrl(image))}" />`,
    `<meta property="og:site_name" content="${SITE}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ld("dealer-jsonld", dealerSchema),
    vehicle ? ld("vehicle-jsonld", vehicle) : "",
  ].filter(Boolean).join("\n    ");
  return template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(full)}</title>`)
    .replace(/<meta\s+name="description"[^>]*>/, () => `<meta name="description" content="${esc(description)}" />`)
    .replace("</head>", () => `  ${head}\n  </head>`);
}

export default function seoPlugin() {
  let outDir = "dist";
  return {
    name: "seo-pages",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    async closeBundle() {
      const template = await readFile(join(outDir, "index.html"), "utf8");
      const cars = JSON.parse(await readFile("public/cars.json", "utf8"));
      const write = async (path, html) => {
        const file = join(outDir, path, "index.html");
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, html);
      };

      for (const [path, title, description] of PAGES) {
        await write(path, render(template, { path, title, description }));
      }
      for (const car of cars) {
        const path = `/car/${car.id}`;
        const title = [car.year, car.make, car.model].filter(Boolean).join(" ");
        const description = car.description || `${title} for sale at US Star Auto Sale in Knoxville, TN.`;
        await write(path, render(template, { path, title, description, image: car.img, vehicle: vehicleSchema(car) }));
      }

      const urls = [
        ...PAGES.map(([path]) => path),
        ...cars.filter((c) => c.status !== "sold").map((c) => `/car/${c.id}`),
      ];
      await writeFile(
        join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${ORIGIN}${u}</loc></url>`)
          .join("\n")}\n</urlset>\n`,
      );
      console.log(`seo-pages: ${PAGES.length + cars.length} pages, ${urls.length} sitemap urls`);
    },
  };
}
