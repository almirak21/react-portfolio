import { useState } from "react";
import awsGenAI from "../assets/certificates/aws-genai.png";
import awsML from "../assets/certificates/aws-ml.png";
import accenture from "../assets/certificates/accenture.png";
import udemy from "../assets/certificates/udemy-ai.png";

const data = [
  { img: awsGenAI, title: "AWS Gen AI", type: "AWS" },
  { img: awsML, title: "AWS ML Foundations", type: "AWS" },
  { img: accenture, title: "Accenture Forage", type: "Industry" },
  { img: udemy, title: "AI Prompt Engineering", type: "AI" },
];

export default function Certificates() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? data : data.filter((c) => c.type === filter);

  return (
    <section id="certificates" className="section">
      <h2 className="section-title">Certificates</h2>

      <div className="filter-buttons">
        {["All", "AWS", "AI", "Industry"].map((f) => (
          <button key={f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <div className="cert-grid">
        {filtered.map((c, i) => (
          <div className="cert-card" key={i}>
            <img src={c.img} />
            <h4>{c.title}</h4>
            <span className="badge">{c.type}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
