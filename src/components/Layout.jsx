import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { ORIGIN, SITE, absUrl } from "../lib/seo.js";

const DEFAULT_DESC =
  "Premium used cars in Knoxville, TN. Browse inventory, schedule a test drive, trade-in, and apply for financing online at US Star Auto Sale.";

// Set/replace a <meta> tag by name or property.
function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

// Wraps every page: header, footer, the floating "Text Us" button, sets the
// per-page <body> class (so the original `body.page-x` CSS still applies),
// page SEO/meta tags, and resets scroll on navigation.
export default function Layout({ bodyClass = "", bodyStyle, title, description, image, noindex = false, children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const full = title ? `${title} | ${SITE}` : SITE;
    const desc = description || DEFAULT_DESC;
    const img = absUrl(image);
    const url = ORIGIN + (pathname.replace(/\/+$/, "") || "/");
    document.title = full;
    setMeta("name", "description", desc);
    setMeta("property", "og:title", full);
    setMeta("property", "og:description", desc);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:image", img);
    setMeta("property", "og:url", url);
    setMeta("property", "og:site_name", SITE);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "robots", noindex ? "noindex" : "index, follow");

    // One canonical address per page, so www / non-www and ?query variants
    // are not treated as duplicates.
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
  }, [title, description, image, noindex, pathname]);

  useEffect(() => {
    document.body.className = bodyClass;
    if (bodyStyle) {
      Object.entries(bodyStyle).forEach(([k, v]) =>
        document.body.style.setProperty(k, v),
      );
    }
    return () => {
      if (bodyStyle) {
        Object.keys(bodyStyle).forEach((k) =>
          document.body.style.removeProperty(k),
        );
      }
    };
  }, [bodyClass, bodyStyle]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      {children}
      <Footer />
      <a className="floating-textus" href="sms:+18659247326" aria-label="Text US Star Auto Sale">
        TEXT US
      </a>
    </>
  );
}
