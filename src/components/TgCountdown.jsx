import { useEffect, useState } from "react";
import { useLang } from "../lib/i18n.jsx";
import { thanksgivingPhase } from "../lib/season.js";

// Live countdown chip for the Thanksgiving hero: days / hours / minutes /
// seconds until Thanksgiving, then until the sale weekend ends.
export default function TgCountdown() {
  const { t } = useLang();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const { phase, target } = thanksgivingPhase(now);
  const ms = Math.max(0, target - now);
  const units = [
    [Math.floor(ms / 86400000), t("tg.cd.d")],
    [Math.floor(ms / 3600000) % 24, t("tg.cd.h")],
    [Math.floor(ms / 60000) % 60, t("tg.cd.m")],
    [Math.floor(ms / 1000) % 60, t("tg.cd.s")],
  ];

  return (
    <div className="tg-countdown" role="timer" aria-live="off">
      <span className="tg-countdown__label">
        <span className="tg-countdown__icon" aria-hidden="true">🦃</span>
        {t(phase === "before" ? "tg.cd.until" : phase === "today" ? "tg.cd.today" : "tg.cd.ends")}
      </span>
      <span className="tg-countdown__units">
        {units.map(([v, k]) => (
          <span className="tg-countdown__unit" key={k}>
            <b>{String(v).padStart(2, "0")}</b>
            <i>{k}</i>
          </span>
        ))}
      </span>
    </div>
  );
}
