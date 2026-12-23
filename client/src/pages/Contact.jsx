import { useShop } from "../store";

export default function Contact() {
  const { settings } = useShop();

  return (
    <>
      <div className="wrap"></div>
      <div className="banner">
        <div className="wrap">
          <h2>Contact SunPeak</h2>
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
                const data = new FormData(event.currentTarget);
                const message = `Hi SunPeak! My name is ${data.get("name")}. I need: ${data.get("service")}. ${data.get("message") || ""}`;
                window.open(`https://wa.me/${settings.wa}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
              }}
            >
              <label htmlFor="name">Full name</label>
              <input id="name" name="name" required />
              <label htmlFor="service">Service needed</label>
              <select id="service" name="service">
                <option>Solar installation</option>
                <option>System maintenance</option>
                <option>Solar training</option>
                <option>Product inquiry</option>
              </select>
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" />
              <button className="btn" type="submit">Send via WhatsApp</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
