import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";

const imgs = {
  chocolate_crunch: img3,
  pistachio: img2,
};

export default function About() {
  return (
    <section id="about" style={{ padding: "100px 48px", maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ overflow: "hidden", borderRadius: 12, aspectRatio: "3/4", background: "#f0ece6" }}>
          <img src={imgs.chocolate_crunch} alt="Chocolate" className="img-hover" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ overflow: "hidden", borderRadius: 12, aspectRatio: "3/4", background: "#f0ece6", marginTop: 40 }}>
          <img src={imgs.pistachio} alt="Pistachio" className="img-hover" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
      <div>
        <div style={{ fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "#999", marginBottom: 20 }}>Our Story</div>
        <h2 className="serif" style={{ fontSize: 48, fontWeight: 700, lineHeight: 1.1, marginBottom: 24 }}>
          Made from<br /><em>real ingredients,</em><br />real care.
        </h2>
        <div style={{ fontSize: 15, lineHeight: 1.9, color: "#666" }}>
          <p style={{ marginBottom: 16 }}>Super Scooper started with a simple belief — Pimpri deserved ice cream that actually tasted like something. Not artificial, not rushed. Real.</p>
          <p style={{ marginBottom: 16 }}>We source the finest dairy, the freshest fruits, and the boldest mix-ins. Every scoop is handcrafted in small batches so nothing ever sits around long enough to lose its magic.</p>
          <p>From our tajín strawberry that shocked everyone to our mango lassi that reminds you of home — each flavour has a story, and we can't wait to share it with you.</p>
        </div>
      </div>
    </section>
  );
}