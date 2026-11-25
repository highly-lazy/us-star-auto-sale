import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import { useCars } from "../lib/useCars.js";
import { carName, normalize } from "../lib/utils.js";
import LocationFields from "../components/LocationFields.jsx";
import { submitFormToTelegram } from "../lib/telegram.js";
import "../css/tradein.css";

export default function TradeIn() {
  const { cars } = useCars();
  const [params] = useSearchParams();
  const [selected, setSelected] = useState("");
  const [sending, setSending] = useState(false);

  const selectedCar = cars.find((c) => String(c.id) === String(selected));

  // Preselect a vehicle when arriving from a car page (?car=Year Make Model)
  useEffect(() => {
    const wanted = normalize(params.get("car"));
    if (!wanted || !cars.length) return;
    const match = cars.find((c) => normalize(carName(c)) === wanted);
    if (match) setSelected(String(match.id));
  }, [params, cars]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    const extras = selectedCar ? { "Selected Car": carName(selectedCar) } : {};
    const form = e.target;
    const ok = await submitFormToTelegram(form, "tradeForm", extras);
    setSending(false);
    if (!ok) {
      alert("Sorry, something went wrong. Please call us at 865-924-7326.");
      return;
    }
    form.reset();
    setSelected("");
    alert("Message sent. We will get back to you!");
  };

  return (
    <Layout bodyClass="page-tradein has-hero" title="Trade‑In Your Vehicle" description="Get a fast trade-in estimate at US Star Auto Sale in Knoxville, TN.">
      <section className="hero-banner">
        <div className="wrapper hero-banner__inner">
          <span className="hero-eyebrow">★ Trade‑In · Knoxville, TN</span>
          <h1 className="hero-title">Trade up. We make it easy.</h1>
          <p className="hero-subtext">Get top dollar for your current ride and put it toward your next one. Free, no‑obligation estimate — usually within 24 hours.</p>
          <div className="hero-buttons">
            <a href="#tradeForm" className="btn btn-red">Get My Estimate</a>
            <Link to="/inventory" className="btn btn-ghost">View Inventory</Link>
          </div>
          <div className="hero-chips">
            <span className="hero-chip">✓ All makes &amp; models</span>
            <span className="hero-chip">✓ Apply value instantly</span>
            <span className="hero-chip">✓ No obligation</span>
          </div>
        </div>
      </section>

      <section className="tradein-section">
        <div className="container tradein-container">
          <h2 className="section-title">Get Trade-In Estimate</h2>

          <form id="tradeForm" className="tradein-form" onSubmit={onSubmit}>
            <div className="form-group">
              <input type="text" name="name" placeholder="Full Name" required />
              <input type="email" name="email" placeholder="Email Address" required />
              <input type="tel" name="phone" placeholder="Phone Number" required />
              <LocationFields />
            </div>

            <label htmlFor="tradeCarSelect">Select Vehicle You Want</label>
            <select name="car" id="tradeCarSelect" required value={selected} onChange={(e) => setSelected(e.target.value)}>
              <option value="">Select Vehicle</option>
              {cars.map((c) => (
                <option key={c.id} value={c.id}>{carName(c)}</option>
              ))}
            </select>
            <div className="selected-car-preview">
              {selectedCar && <img id="tradeCarImage" src={selectedCar.img} alt="Selected Vehicle" loading="lazy" decoding="async" />}
            </div>

            <h3 className="form-subtitle">Your Trade-In Vehicle</h3>
            <div className="form-group">
              <input type="text" name="make" placeholder="Make" />
              <input type="text" name="model" placeholder="Model" />
            </div>
            <div className="form-group">
              <input type="text" name="year" placeholder="Year" />
              <input type="text" name="mileage" placeholder="Mileage" />
            </div>
            <textarea name="message" placeholder="Additional Information (Optional)"></textarea>

            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? "Sending…" : "Get Trade-In Estimate"}
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
}
