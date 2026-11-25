import { useState } from "react";
import { submitFormToTelegram } from "../lib/telegram.js";
import LocationFields from "./LocationFields.jsx";
import { useLang } from "../lib/i18n.jsx";

// Short "is it still available?" form on each vehicle page. The vehicle goes
// along with the submission, so the customer never has to type it.
export default function VehicleInquiry({ car, name }) {
  const { t } = useLang();
  const [status, setStatus] = useState("idle"); // idle | busy | sent | error

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("busy");
    const ok = await submitFormToTelegram(form, "Vehicle Inquiry", {
      Vehicle: name,
      Stock: car.stock || "",
      "Listed price": car.price ?? "",
    });
    setStatus(ok ? "sent" : "error");
  };

  return (
    <section className="vdp-block vdp-inquiry" id="inquiry">
      <h2>{t("inq.title")}</h2>
      {status === "sent" ? (
        <p className="vdp-inquiry__ok" role="status">{t("lead.ok")}</p>
      ) : (
        <form className="vdp-inquiry__form" onSubmit={onSubmit}>
          <p className="full vdp-inquiry__sub">{t("inq.sub")}</p>
          <input type="text" name="name" placeholder={t("inq.name")} aria-label={t("inq.name")} autoComplete="name" required />
          <input type="tel" name="phone" placeholder={t("lead.phone")} aria-label={t("lead.phone")} autoComplete="tel" required />
          <LocationFields />
          <textarea className="full" name="message" rows={2} placeholder={t("inq.message")} aria-label={t("inq.message")}></textarea>
          {status === "error" && <p className="full vdp-inquiry__err" role="alert">{t("form.error")}</p>}
          <button type="submit" className="btn btn-primary full" disabled={status === "busy"}>
            {status === "busy" ? t("lead.sending") : t("inq.send")}
          </button>
        </form>
      )}
    </section>
  );
}
