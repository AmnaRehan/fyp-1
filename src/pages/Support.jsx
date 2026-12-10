import { useState } from "react";
import { faqs } from "../data/demo.js";

export default function Support() {
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  };

  return (
    <div className="page">
      <h1 className="center">Support Center</h1>
      <p className="muted center" style={{ fontSize: 22, marginBottom: 36 }}>Find answers or contact us</p>

      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", alignItems: "start" }}>
        <div className="card">
          <h2 style={{ fontSize: 30 }}>FAQs</h2>
          {faqs.map((f) => (
            <details className="faq" key={f.q}>
              <summary style={{ fontSize: 20 }}>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <div className="card">
          <h2 style={{ fontSize: 30 }}>Contact us</h2>
          {sent && <div className="toast">✓ Message sent (demo, nothing was actually sent)</div>}
          <form onSubmit={submit}>
            <input type="text" required placeholder="Name" style={{ marginBottom: 14 }} />
            <input type="email" required placeholder="Email" style={{ marginBottom: 14 }} />
            <textarea required placeholder="Your message" />
            <button className="btn block" style={{ marginTop: 20 }} type="submit">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
}
