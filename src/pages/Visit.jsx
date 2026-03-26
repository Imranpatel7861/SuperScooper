import qrCode from "../assets/qr.png";
import img1 from "../assets/img1.png";
import img4 from "../assets/img4.png";

const imgs = {
  mango: img1,
  vanilla_chip: img4,
};

export default function Visit() {
  return (
    <section id="visit" style={{ padding: "100px 48px", maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
      <div>
        <div style={{ fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "#999", marginBottom: 20 }}>Come Visit</div>
        <h2 className="serif" style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.1, marginBottom: 32 }}>
          Find your<br /><em>happy place.</em>
        </h2>
        <div style={{ fontSize: 15, lineHeight: 1.9, color: "#555", marginBottom: 12 }}>📍 Vishal Nagar Pimple Nilakh Pimpri-Chinchwad, Pune</div>
        <div style={{ fontSize: 15, lineHeight: 1.9, color: "#555", marginBottom: 12 }}>⏰ Daily · 10:00 AM – 11:00 PM</div>
        <div style={{ fontSize: 15, lineHeight: 1.9, color: "#555", marginBottom: 40 }}>⭐ 4.5 on Google</div>
        <a href="https://maps.app.goo.gl/mFGDHvkMtNZJhDHBA" target="_blank"
           style={{ display: "inline-block", background: "#1a1a1a", color: "#fff", padding: "14px 32px", borderRadius: 100, fontSize: 13, fontWeight: 500, textDecoration: "none", marginBottom: 40 }}>
          📍 Open in Google Maps →
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 32, padding: "24px", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 16, background: "#faf9f7", maxWidth: 340 }}>
          <img src={qrCode} alt="QR Code" style={{ width: 90, height: 90, borderRadius: 8 }} />
          <div>
            <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "#999", marginBottom: 6 }}>Scan to Navigate</div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "#1a1a1a", marginBottom: 4 }}>Super Scooper</div>
            <div style={{ fontSize: 12, color: "#888", lineHeight: 1.5 }}>Vishal Nagar Pimple Nilakh<br /> Pimpri-Chinchwad, Pune, Maharashtra</div>
          </div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ overflow: "hidden", borderRadius: 12, aspectRatio: "3/4", background: "#f0ece6" }}>
          <img src={imgs.mango} alt="Mango" className="img-hover" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ overflow: "hidden", borderRadius: 12, aspectRatio: "3/4", background: "#f0ece6", marginTop: 40 }}>
          <img src={imgs.vanilla_chip} alt="Vanilla" className="img-hover" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
    </section>
  );
}