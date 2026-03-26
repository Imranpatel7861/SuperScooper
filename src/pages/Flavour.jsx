import { useState } from "react";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";
import img5 from "../assets/img5.png";

const imgs = {
  strawberry_tajin: img5,
  vanilla_chip: img4,
  chocolate_crunch: img3,
  pistachio: img2,
  mango: img1,
};

const flavors = [
  { key: "strawberry_tajin", name: "Strawberry Tajín", tag: "Fan Favourite", desc: "Fresh strawberry kissed with zesty tajín — our most talked-about scoop." },
  { key: "vanilla_chip", name: "Vanilla Chip", tag: "Classic", desc: "Madagascar vanilla with dark chocolate chips. Simple. Perfect." },
  { key: "chocolate_crunch", name: "Chocolate Crunch", tag: "Bestseller", desc: "Belgian chocolate packed with praline clusters. Pure indulgence." },
  { key: "pistachio", name: "Pistachio Dream", tag: "Signature", desc: "Vibrant pistachio with roasted nuts and floral notes." },
  { key: "mango", name: "Mango Scoop", tag: "Local Pride", desc: "Alphonso mango swirled into a creamy lassi-inspired dream." },
];

export default function Flavour() {
  const [active, setActive] = useState(0);
  const f = flavors[active];

  return (
    <section id="flavours" style={{ background: "#f5f2ee", padding: "100px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56 }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "#999", marginBottom: 12 }}>The Menu</div>
            <h2 className="serif" style={{ fontSize: 48, fontWeight: 700, margin: 0 }}>Signature Scoops</h2>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {flavors.map((fl, i) => (
              <button key={i} onClick={() => setActive(i)}
                      className={`pill${active === i ? " active" : ""}`}
                      style={{ padding: "8px 18px", borderRadius: 100, fontSize: 12, border: "1px solid #ccc", background: active === i ? "#1a1a1a" : "transparent", color: active === i ? "#fff" : "#444", fontWeight: 400 }}>
                {fl.name}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div style={{ overflow: "hidden", borderRadius: 16, aspectRatio: "1/1", background: "#e8e3dc" }}>
            <img src={imgs[f.key]} alt={f.name} className="img-hover" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div>
            <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "#999", marginBottom: 16 }}>{f.tag}</div>
            <h3 className="serif" style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.05, marginBottom: 24 }}>{f.name}</h3>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "#666", marginBottom: 32, maxWidth: 380 }}>{f.desc}</p>
            <div style={{ width: 60, height: 1, background: "#ccc" }} />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginTop: 60 }}>
          {flavors.map((fl, i) => (
            <div key={i} onClick={() => setActive(i)} style={{ cursor: "pointer", opacity: active === i ? 1 : 0.5, transition: "opacity 0.3s" }}>
              <div style={{ overflow: "hidden", borderRadius: 10, aspectRatio: "1/1", background: "#e8e3dc" }}>
                <img src={imgs[fl.key]} alt={fl.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s", transform: active === i ? "scale(1.08)" : "scale(1)" }} />
              </div>
              <div style={{ marginTop: 10, fontSize: 12, fontWeight: 500, color: active === i ? "#1a1a1a" : "#999" }}>{fl.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}