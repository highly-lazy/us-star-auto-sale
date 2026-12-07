import { Link } from "react-router-dom";
import HeroRatings from "./HeroRatings.jsx";
import XmasCountdown from "./XmasCountdown.jsx";
import { useLang } from "../lib/i18n.jsx";
import { isChristmasSeason } from "../lib/season.js";

// Seasonal skin for the hero: on for December (through New Year's Eve),
// then the regular copy, colours and CTA come back on their own.
const CHRISTMAS = isChristmasSeason();

export default function Hero({ count }) {
  const { t } = useLang();

  const stats = [
    { v: count ? String(count) : "—", k: t("hero.stat.inStock") },
    { v: t("hero.stat.allCreditV"), k: t("hero.stat.allCredit") },
    { v: t("hero.stat.historyV"), k: t("hero.stat.history") },
  ];

  return (
    <section className={`hero hero--v2${CHRISTMAS ? " hero--christmas" : ""}`}>
      {/* One plate: a near-black wide frame whose left third is empty, so the
          headline sits on clean darkness. The image is set in CSS so the
          smaller file can be swapped in on phones. */}
      <div className="hero__media" aria-hidden="true">
        <div className="hero__slide is-on" />
      </div>
      <div className="hero__veil" aria-hidden="true" />
      <div className="hero__glow hero__glow--a" aria-hidden="true" />
      <div className="hero__glow hero__glow--b" aria-hidden="true" />
      <div className="hero__sweep" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />
      {CHRISTMAS && (
        <div className="hero__snow" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => <span key={i} />)}
        </div>
      )}

      <div className="container hero__inner">
        <span className="hero-kicker">
          <span className="hero-kicker__dot" aria-hidden="true" />
          {t(CHRISTMAS ? "hero.xm.kicker" : "hero.kicker")}
        </span>

        <h1 className="hero-title">
          {CHRISTMAS
            ? <>{t("hero.xm.titleA")} <em>{t("hero.xm.titleB")}</em></>
            : <>{t("hero.titleA")} <em>{t("hero.titleB")}</em></>}
        </h1>

        {CHRISTMAS && <XmasCountdown />}

        <p className="hero-subtext">
          {CHRISTMAS
            ? t("hero.xm.subtext")
            : count ? t("hero.subtext").replace("{n}", count) : t("hero.subtextPlain")}
        </p>

        <div className="hero-actions">
          {CHRISTMAS
            ? <Link className="btn btn-primary" to="/inventory?status=deals">{t("hero.xm.cta")}</Link>
            : <Link className="btn btn-primary" to="/inventory">{t("cta.viewInventory")}</Link>}
          <Link className="btn btn-ghost" to="/financing">{t("cta.preApproved")}</Link>
        </div>

        <HeroRatings />
      </div>

      <div className="hero__stats" aria-hidden="false">
        <div className="container hero__stats-inner">
          {stats.map((s) => (
            <div className="hero__stat" key={s.k}>
              <b>{s.v}</b>
              <span>{s.k}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
