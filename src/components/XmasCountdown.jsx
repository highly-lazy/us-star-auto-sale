import { useEffect, useState } from "react";
import { useLang } from "../lib/i18n.jsx";
import { christmasPhase } from "../lib/season.js";

// Live countdown chip for the Christmas hero: days / hours / minutes /
// seconds until Christmas Day, then until the year-end sale ends.
export default function XmasCountdown() {
  const { t } = useLang();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const { phase, target } = christmasPhase(now);
  const ms = Math.max(0, target - now);
  const units = [
    [Math.floor(ms / 86400000), t("xm.cd.d")],
    [Math.floor(ms / 3600000) % 24, t("xm.cd.h")],
    [Math.floor(ms / 60000) % 60, t("xm.cd.m")],
    [Math.floor(ms / 1000) % 60, t("xm.cd.s")],
  ];

  return (
    <div className="xm-countdown" role="timer" aria-live="off">
      <span className="xm-countdown__label">
        <span className="xm-countdown__icon" aria-hidden="true">🎄</span>
        {t(phase === "before" ? "xm.cd.until" : phase === "today" ? "xm.cd.today" : "xm.cd.ends")}
      </span>
      <span className="xm-countdown__units">
        {units.map(([v, k]) => (
          <span className="xm-countdown__unit" key={k}>
            <b>{String(v).padStart(2, "0")}</b>
            <i>{k}</i>
          </span>
        ))}
      </span>
    </div>
  );
}
