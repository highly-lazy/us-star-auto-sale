// Search and social metadata. Shared by the app and the build step in
// scripts/seo-plugin.mjs, so it must not use browser APIs.
export const ORIGIN = "https://www.autoussales.com";
export const SITE = "US Star Auto Sale";

export const absUrl = (p) => new URL(String(p || "/assets/icons/logo.png"), `${ORIGIN}/`).href;

export const dealerSchema = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  "@id": `${ORIGIN}/#dealer`,
  name: SITE,
  url: `${ORIGIN}/`,
  logo: absUrl(),
  image: absUrl(),
  telephone: "+1-865-924-7326",
  email: "sales@autoussales.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "7665 Maynardville Pike",
    addressLocality: "Knoxville",
    addressRegion: "TN",
    postalCode: "37938",
    addressCountry: "US",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
  sameAs: [
    "https://www.facebook.com/usstarautosale/",
    "https://www.cargurus.com/Cars/m-US-Star-Auto-Group-LLC-sp463559",
  ],
};

const num = (v) => {
  const n = Number(String(v ?? "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : undefined;
};

// JSON.stringify drops the undefined fields, so missing data is simply omitted.
export function vehicleSchema(car) {
  const name = [car.year, car.make, car.model].filter(Boolean).join(" ");
  const url = `${ORIGIN}/car/${car.id}`;
  const price = num(car.price);
  const miles = num(car.mileage);
  const images = (car.images?.length ? car.images : [car.img]).filter(Boolean).slice(0, 6);
  return {
    "@context": "https://schema.org",
    "@type": "Car",
    name,
    url,
    description: car.description || undefined,
    image: images.map(absUrl),
    brand: car.make ? { "@type": "Brand", name: car.make } : undefined,
    model: car.model || undefined,
    vehicleModelDate: car.year ? String(car.year) : undefined,
    vehicleIdentificationNumber: car.vin || undefined,
    sku: car.stock || undefined,
    color: car.color && car.color !== "Unknown" ? car.color : undefined,
    vehicleTransmission: car.transmission || undefined,
    mileageFromOdometer: miles
      ? { "@type": "QuantitativeValue", value: miles, unitCode: "SMI" }
      : undefined,
    itemCondition: `https://schema.org/${car.condition === "new" ? "New" : "Used"}Condition`,
    offers: price
      ? {
          "@type": "Offer",
          url,
          price,
          priceCurrency: "USD",
          availability: `https://schema.org/${car.status === "sold" ? "SoldOut" : "InStock"}`,
          seller: { "@id": `${ORIGIN}/#dealer` },
        }
      : undefined,
  };
}
