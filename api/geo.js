// Vercel function: approximate visitor location, read from the headers Vercel
// adds to every request. No third-party lookup, nothing stored, and the IP
// address itself is never returned.
export default function handler(req, res) {
  const read = (name) => {
    const raw = req.headers[name];
    const value = Array.isArray(raw) ? raw[0] : raw;
    if (!value) return "";
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  };

  res.setHeader("Cache-Control", "private, no-store");
  res.status(200).json({
    city: read("x-vercel-ip-city"),
    region: read("x-vercel-ip-country-region"),
    country: read("x-vercel-ip-country"),
    zip: read("x-vercel-ip-postal-code"),
  });
}
