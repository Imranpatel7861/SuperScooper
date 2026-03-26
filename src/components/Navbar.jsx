import { useState, useEffect } from "react";

export default function Navbar() {
  return (
    <nav style={{ position: "fixed", top: 0, width: "100%", zIndex: 50, background: "rgba(250,249,247,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(0,0,0,0.07)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 48px" }}>
      <div className="serif" style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>Super Scooper</div>
      <div style={{ display: "flex", gap: 36, fontSize: 13, color: "#666", fontWeight: 400 }}>
        <a href="#about" style={{ textDecoration: "none", color: "inherit" }}>About</a>
        <a href="#flavours" style={{ textDecoration: "none", color: "inherit" }}>Flavours</a>
          <Link to="/visit" style={{ textDecoration: "none", color: "inherit" }}>
          Visit
        </Link>
        <a href="#menu" style={{ textDecoration: "none", color: "inherit" }}>Menu</a>
        <a href="#Contact" style={{ textDecoration: "none", color: "inherit" }}>Contact</a>
        <a href="#menu" style={{ textDecoration: "none", color: "inherit" }}>Feedback</a>
      </div>
      <a href="https://maps.app.goo.gl/mFGDHvkMtNZJhDHBA" target="_blank"
         style={{ fontSize: 13, fontWeight: 500, textDecoration: "none", color: "#1a1a1a", borderBottom: "1px solid #1a1a1a", paddingBottom: 1 }}>
        Find us →
      </a>
    </nav>
  );
}