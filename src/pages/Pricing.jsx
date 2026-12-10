import { pricing } from "../data/demo.js";

export default function Pricing() {
  return (
    <div className="page">
      <h1 className="center">Pricing</h1>
      <p className="muted center" style={{ fontSize: 22, marginBottom: 44 }}>Informational only in this prototype</p>
      <div className="grid c3">
        {pricing.map((p) => (
          <div key={p.name} className={"card" + (p.highlight ? " hl" : "")}>
            <h3>{p.name}</h3>
            <div className="stat" style={{ fontSize: 44, margin: "10px 0 18px" }}>{p.price}</div>
            {p.features.map((f) => (
              <div className="detail" key={f} style={{ fontSize: 18 }}>{f}</div>
            ))}
            <button className={"btn block" + (p.highlight ? "" : " outline")} style={{ marginTop: 24 }}>Choose plan</button>
          </div>
        ))}
      </div>
    </div>
  );
}
