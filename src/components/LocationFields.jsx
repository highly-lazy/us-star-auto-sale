import { STATES } from "../lib/states.js";
import { useLang } from "../lib/i18n.jsx";

// City + state inputs shared by the lead forms. Browser autofill fills both.
export default function LocationFields() {
  const { t } = useLang();
  return (
    <>
      <input type="text" name="city" placeholder={t("form.city")} aria-label={t("form.city")} autoComplete="address-level2" maxLength={60} required />
      <select name="state" aria-label={t("form.state")} autoComplete="address-level1" required defaultValue="">
        <option value="">{t("form.state")}</option>
        {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
    </>
  );
}
