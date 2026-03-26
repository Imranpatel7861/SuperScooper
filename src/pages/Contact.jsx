import { useState, useEffect, useRef } from "react";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";
import img5 from "../assets/img5.png";
// const imgs = {
//   strawberry_tajin: img5,
//   vanilla_chip: img4,
//   chocolate_crunch: img3,
//   pistachio: img2,   // swap in your real images
//   mango: img1,       // swap in your real images
// };

const FLAVORS = [
  { name: "Mango Bliss", label: "Seasonal Favourite", img: img1, bg: "#FDF6EC" },
  { name: "Pista Dream", label: "Best Seller", img: img2, bg: "#F3F9F0" },
  { name: "Chocolate Crunch", label: "Bestseller", img: img3, bg: "#F9F3EE" },
  { name: "Vanilla Chip", label: "Classic", img: img4, bg: "#F9F9F7" },
  { name: "Strawberry Fields", label: "Customer Pick", img: img5, bg: "#FDF3F6" },
];


export default function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); setSubmitted(true); };

  const subjects = ["General Enquiry", "Bulk / Event Order", "Franchise", "Feedback", "Other"];

  const faqs = [
    { q: "Do you take phone or walk-in orders?", a: "Yes — walk in anytime during store hours and our team will scoop your favourite flavour fresh. Phone orders available too for pickup." },
    { q: "Can I order a custom flavour for an event?", a: "Absolutely. For large or custom orders, reach out at least 3 days in advance and we'll make it happen." },
    { q: "Do you offer home delivery?", a: "We're available on Swiggy and Zomato for delivery within Pimpri-Chinchwad. Check the apps for live availability." },
    { q: "Do you cater for weddings and corporate events?", a: "Yes — we offer live scooping stations, custom packaging, and curated flavour menus for special occasions." },
  ];

  return (
    <div style={{ fontFamily: "serif", background: "#F7F4EF", minHeight: "100vh", color: "#111" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #F7F4EF; }
        .cg { font-family: 'Cormorant Garamond', serif; }
        .dm { font-family: 'DM Sans', sans-serif; }

        /* NAV */
        .nav-link { font-family: 'DM Sans', sans-serif; font-size: 0.85rem; color: #444; text-decoration: none; letter-spacing: 0.04em; transition: color 0.2s; }
        .nav-link:hover { color: #111; }
        .nav-find { font-family: 'DM Sans', sans-serif; font-size: 0.85rem; font-weight: 600; color: #111; text-decoration: none; display: flex; align-items: center; gap: 6px; border-bottom: 1.5px solid #111; padding-bottom: 1px; transition: opacity 0.2s; }
        .nav-find:hover { opacity: 0.6; }

        /* FORM */
        .field-label { font-family: 'DM Sans', sans-serif; font-size: 0.7rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #999; margin-bottom: 8px; display: block; }
        .field { width: 100%; padding: 13px 0; border: none; border-bottom: 1.5px solid #D8D2C9; background: transparent; font-family: 'DM Sans', sans-serif; font-size: 0.95rem; color: #111; outline: none; transition: border-color 0.25s; }
        .field:focus { border-bottom-color: #111; }
        .field::placeholder { color: #BBB5AC; }
        select.field { appearance: none; cursor: pointer; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 4px center; }
        textarea.field { resize: none; min-height: 100px; }
        .submit-btn { background: #111; color: #F7F4EF; font-family: 'DM Sans', sans-serif; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; padding: 16px 40px; border: none; border-radius: 100px; cursor: pointer; transition: all 0.3s; }
        .submit-btn:hover { background: #333; transform: translateY(-1px); }

        /* INFO CARDS */
        .info-row { display: flex; gap: 1.5rem; flex-wrap: wrap; }
        .info-item { flex: 1; min-width: 160px; }

        /* CONTACT CARD */
        .contact-card { background: #fff; border-radius: 16px; padding: 2.2rem; }

        /* FAQ */
        .faq-item { border-bottom: 1px solid #E5E0D9; }
        .faq-q { width: 100%; text-align: left; background: none; border: none; cursor: pointer; padding: 1.2rem 0; display: flex; justify-content: space-between; align-items: center; font-family: 'DM Sans', sans-serif; font-size: 0.95rem; font-weight: 500; color: #111; }
        .faq-q:hover { color: #555; }
        .faq-a { font-family: 'DM Sans', sans-serif; font-size: 0.88rem; color: #777; line-height: 1.7; padding-bottom: 1.2rem; }

        /* HOVER */
        .flavor-row-item { transition: transform 0.3s; cursor: default; }
        .flavor-row-item:hover { transform: translateY(-3px); }

        /* Social */
        .soc-link { display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid #EDE8E1; font-family: 'DM Sans', sans-serif; font-size: 0.9rem; color: #333; text-decoration: none; transition: color 0.2s; }
        .soc-link:hover { color: #111; }
        .soc-link:last-child { border-bottom: none; }

        /* Map */
        .map-frame { width: 100%; height: 280px; border: none; border-radius: 12px; }

        /* Success */
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.5s ease forwards; }

        @media (max-width: 900px) {
          .main-flex { flex-direction: column !important; }
          .nav-center { display: none !important; }
        }
        @media (max-width: 600px) {
          .form-row { flex-direction: column !important; }
        }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ background: "#F7F4EF", borderBottom: "1px solid #E5E0D9", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <a href="#" className="cg" style={{ fontSize: "1.25rem", fontWeight: 600, color: "#111", textDecoration: "none", letterSpacing: "0.02em" }}>Super Scooper</a>
          <div className="nav-center" style={{ display: "flex", gap: "2.5rem" }}>
            <a href="#" className="nav-link">About</a>
            <a href="#" className="nav-link">Flavours</a>
            <a href="#" className="nav-link">Visit</a>
            <a href="#" className="nav-link" style={{ color: "#111", fontWeight: 600 }}>Contact</a>
          </div>
          <a href="#" className="nav-find">Find us →</a>
        </div>
      </nav>

      {/* ── PAGE HEADER ── */}
      <header style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 40px 56px" }}>
        <p className="dm" style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "#AAA", marginBottom: "1.2rem" }}>PIMPRI · CONTACT US</p>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem" }}>
          <div>
            <h1 className="cg" style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)", fontWeight: 400, lineHeight: 1.0, letterSpacing: "-0.01em" }}>
              Say hello.<br />
              <em>We're listening.</em>
            </h1>
          </div>
          <p className="dm" style={{ fontSize: "0.95rem", color: "#666", lineHeight: 1.75, maxWidth: 380 }}>
            Whether it's a bulk order, an event, a franchise enquiry, or just a note about your favourite scoop — we'd love to hear from you.
          </p>
        </div>
        {/* Thin rule */}
        <div style={{ borderTop: "1px solid #D8D2C9", marginTop: "3rem" }} />
      </header>

      {/* ── MAIN CONTENT ── */}
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px 80px" }}>
        <div className="main-flex" style={{ display: "flex", gap: "4rem", alignItems: "flex-start" }}>

          {/* LEFT — FORM */}
          <div style={{ flex: "1.1", minWidth: 300 }}>
            {!submitted ? (
              <>
                <h2 className="cg" style={{ fontSize: "1.6rem", fontWeight: 500, marginBottom: "2rem", lineHeight: 1.2 }}>Send a message</h2>
                <form onSubmit={submit}>
                  <div className="form-row" style={{ display: "flex", gap: "2rem", marginBottom: "2rem" }}>
                    <div style={{ flex: 1 }}>
                      <label className="field-label">Name</label>
                      <input className="field" name="name" type="text" placeholder="Your full name" required value={form.name} onChange={handle} onFocus={() => setFocused("name")} onBlur={() => setFocused("")} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label className="field-label">Phone</label>
                      <input className="field" name="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={handle} onFocus={() => setFocused("phone")} onBlur={() => setFocused("")} />
                    </div>
                  </div>
                  <div style={{ marginBottom: "2rem" }}>
                    <label className="field-label">Email</label>
                    <input className="field" name="email" type="email" placeholder="you@example.com" required value={form.email} onChange={handle} onFocus={() => setFocused("email")} onBlur={() => setFocused("")} />
                  </div>
                  <div style={{ marginBottom: "2rem" }}>
                    <label className="field-label">Subject</label>
                    <select className="field" name="subject" value={form.subject} onChange={handle} onFocus={() => setFocused("subject")} onBlur={() => setFocused("")}>
                      <option value="">Select a topic</option>
                      {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div style={{ marginBottom: "2.5rem" }}>
                    <label className="field-label">Message</label>
                    <textarea className="field" name="message" placeholder="How can we help you?" required value={form.message} onChange={handle} onFocus={() => setFocused("message")} onBlur={() => setFocused("")} />
                  </div>
                  <button type="submit" className="submit-btn">Send message →</button>
                </form>
              </>
            ) : (
              <div className="fade-up" style={{ paddingTop: "3rem" }}>
                <p className="dm" style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "#AAA", marginBottom: "1.5rem" }}>MESSAGE SENT</p>
                <h2 className="cg" style={{ fontSize: "3rem", fontWeight: 400, lineHeight: 1.1, marginBottom: "1.2rem" }}>
                  Thank you,<br /><em>{form.name || "friend"}.</em>
                </h2>
                <p className="dm" style={{ color: "#666", lineHeight: 1.75, maxWidth: 380, marginBottom: "2.5rem", fontSize: "0.95rem" }}>
                  We've received your message and will get back to you within 24 hours. In the meantime, come in for a scoop — we're open daily.
                </p>
                <button className="submit-btn" onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}>Send another →</button>
              </div>
            )}

            {/* Divider */}
            <div style={{ borderTop: "1px solid #D8D2C9", margin: "3.5rem 0" }} />

            {/* FAQ */}
            <h2 className="cg" style={{ fontSize: "1.6rem", fontWeight: 500, marginBottom: "1.5rem" }}>Common questions</h2>
            <div>
              {faqs.map((f, i) => (
                <div key={i} className="faq-item">
                  <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span>{f.q}</span>
                    <span style={{ fontSize: "1.2rem", fontWeight: 300, color: "#AAA", lineHeight: 1 }}>{openFaq === i ? "−" : "+"}</span>
                  </button>
                  {openFaq === i && <p className="faq-a">{f.a}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — INFO */}
          <div style={{ flex: 0.85, minWidth: 280, display: "flex", flexDirection: "column", gap: "2rem" }}>

            {/* Featured image card */}
            <div style={{ borderRadius: 16, overflow: "hidden", position: "relative", background: "#EDE9E3" }}>
              <img src={img5} alt="Chocolate Crunch" style={{ width: "100%", height: 320, objectFit: "cover", display: "block" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(247,244,239,0.95)", padding: "1.2rem 1.5rem" }}>
                <p className="dm" style={{ fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#AAA", marginBottom: 4 }}>BESTSELLER</p>
                <p className="cg" style={{ fontSize: "1.4rem", fontWeight: 500 }}>Chocolate Crunch</p>
              </div>
            </div>

            {/* Info block */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "2rem" }}>
              <div style={{ marginBottom: "1.8rem" }}>
                <p className="dm" style={{ fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#AAA", marginBottom: "0.8rem" }}>LOCATION</p>
                <p className="cg" style={{ fontSize: "1.15rem", fontWeight: 500, marginBottom: "0.3rem" }}>Super Scooper Ice Cream</p>
                <p className="dm" style={{ fontSize: "0.88rem", color: "#666", lineHeight: 1.7 }}>Pimpri-Chinchwad, Pune<br />Maharashtra, India</p>
              </div>
              <div style={{ borderTop: "1px solid #EDE8E1", paddingTop: "1.5rem", marginBottom: "1.8rem" }}>
                <p className="dm" style={{ fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#AAA", marginBottom: "0.8rem" }}>HOURS</p>
                <p className="dm" style={{ fontSize: "0.88rem", color: "#333", lineHeight: 1.7 }}>
                  Monday – Sunday<br />
                  <span style={{ fontWeight: 600 }}>11:00 AM – 10:30 PM</span>
                </p>
                <p className="dm" style={{ fontSize: "0.78rem", color: "#5A8A5A", fontWeight: 600, marginTop: 6 }}>● Open all week, all year</p>
              </div>
              <div style={{ borderTop: "1px solid #EDE8E1", paddingTop: "1.5rem" }}>
                <p className="dm" style={{ fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#AAA", marginBottom: "0.8rem" }}>GET IN TOUCH</p>
                <a href="tel:+91" className="dm" style={{ display: "block", fontSize: "0.88rem", color: "#333", textDecoration: "none", marginBottom: 4 }}>+91 00000 00000</a>
                <a href="mailto:hello@superscooper.in" className="dm" style={{ fontSize: "0.88rem", color: "#777", textDecoration: "none" }}>hello@superscooper.in</a>
              </div>
            </div>

            {/* Social */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "1.5rem 2rem" }}>
              <p className="dm" style={{ fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#AAA", marginBottom: "0.5rem" }}>FIND US ON</p>
              {[
                { label: "Instagram", handle: "@superscooper.pune" },
                { label: "Facebook", handle: "Super Scooper Pune" },
                { label: "Google Maps", handle: "View directions & reviews" },
              ].map(s => (
                <a key={s.label} href="#" className="soc-link">
                  <span style={{ flex: 1 }}>
                    <span style={{ fontWeight: 600 }}>{s.label}</span>
                    <span style={{ color: "#AAA", marginLeft: 10, fontSize: "0.82rem" }}>{s.handle}</span>
                  </span>
                  <span style={{ color: "#CCC", fontSize: "0.85rem" }}>→</span>
                </a>
              ))}
            </div>

            {/* Map */}
            <div style={{ borderRadius: 16, overflow: "hidden" }}>
              <iframe
                className="map-frame"
                title="Super Scooper Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.5!2d73.7849503!3d18.5802607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf5ea036d8d7%3A0xb359dd9499eb18fc!2sSuper%20Scooper%20Ice%20Cream!5e0!3m2!1sen!2sin!4v1234567890"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* ── DIVIDER ── */}
        <div style={{ borderTop: "1px solid #D8D2C9", margin: "5rem 0 4rem" }} />

        {/* ── FLAVOUR STRIP ── */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
          <h2 className="cg" style={{ fontSize: "1.8rem", fontWeight: 400 }}>While you're here — <em>try a scoop.</em></h2>
          <a href="#" className="dm" style={{ fontSize: "0.85rem", color: "#111", textDecoration: "none", borderBottom: "1px solid #111", paddingBottom: 1 }}>View all flavours →</a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem" }}>
          {FLAVORS.map((f, i) => (
            <div key={i} className="flavor-row-item" style={{ borderRadius: 14, overflow: "hidden", background: f.bg }}>
              <img src={f.img} alt={f.name} style={{ width: "100%", height: 160, objectFit: "cover", display: "block" }} />
              <div style={{ padding: "0.9rem 1rem" }}>
                <p className="dm" style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#AAA", marginBottom: 3 }}>{f.label}</p>
                <p className="cg" style={{ fontSize: "1.05rem", fontWeight: 500 }}>{f.name}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid #D8D2C9", background: "#F7F4EF" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "2.5rem 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <span className="cg" style={{ fontSize: "1.1rem", fontWeight: 600 }}>Super Scooper</span>
          <span className="dm" style={{ fontSize: "0.8rem", color: "#AAA" }}>© 2025 Super Scooper Ice Cream · Pimpri-Chinchwad, Pune</span>
          <a href="#" className="nav-find" style={{ fontSize: "0.8rem" }}>Find us →</a>
        </div>
      </footer>
    </div>
  );
}