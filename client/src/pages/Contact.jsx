import { useState } from "react";
import { apiUrl } from "../config";
import { useShop } from "../store";

export default function Contact() {
  const { settings } = useShop();
  const [sending, setSending] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  return (
    <>
      <div className="wrap"></div>
      <div className="banner">
        <div className="wrap">
          <h1>Contact SunPeak</h1>
          <p className="sub">Request a solar quote or speak with our support team.</p>
        </div>
      </div>
      <div className="wrap" style={{ paddingTop: "26px" }}>
        <div className="two">
          <div>
            <div className="card">
              <h3>Visit us</h3>
              <p>{settings.address}</p>
              <p><b>Opening hours:</b> {settings.hours}</p>
              <a className="btn line" href={settings.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps</a>
            </div>
            <div className="card" style={{ marginTop: "16px" }}>
              <h3>Talk to us</h3>
              <p>
                <b>WhatsApp:</b> <a href={`https://wa.me/${settings.wa}`} target="_blank" rel="noreferrer">+234 813 455 3751</a><br />
                <b>Phone:</b> <a href={`tel:${settings.phone}`}>{settings.phone}</a><br />
                <b>Email:</b> <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </p>
            </div>
          </div>
          <div className="card">
            <h3>Get a solar quote</h3>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const form = event.currentTarget;
                const data = new FormData(form);
                setSending(true);
                setFormMessage("");
                fetch(apiUrl("/api/contact"), {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  credentials: "include",
                  body: JSON.stringify({
                    name: data.get("name"),
                    email: data.get("email"),
                    message: `Service requested: ${data.get("service")}\n\n${data.get("message") || ""}`,
                  }),
                })
                  .then(async (response) => {
                    const result = await response.json();
                    if (!response.ok)
                      throw new Error(result.error || "Could not send your message.");
                    form.reset();
                    setFormMessage("Thanks — your message was sent to SunPeak.");
                  })
                  .catch((error) => {
                    setFormMessage(
                      `${error.message} You can contact us directly on WhatsApp instead.`,
                    );
                  })
                  .finally(() => setSending(false));
              }}
            >
              <label htmlFor="name">Full name</label>
              <input id="name" name="name" required />
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" required />
              <label htmlFor="service">Service needed</label>
              <select id="service" name="service">
                <option>Solar installation</option>
                <option>System maintenance</option>
                <option>Solar training</option>
                <option>Product inquiry</option>
              </select>
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" />
              <button className="btn" type="submit" disabled={sending}>
                {sending ? "Sending..." : "Send message"}
              </button>
              <p role="status" aria-live="polite">{formMessage}</p>
              <a href={`https://wa.me/${settings.wa}`} target="_blank" rel="noreferrer">
                Contact us directly on WhatsApp
              </a>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
