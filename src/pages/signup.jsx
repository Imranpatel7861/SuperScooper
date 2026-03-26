import { useState } from "react";

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D4845A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D4845A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const LockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D4845A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

export default function SuperScooper() {
  const [mode, setMode] = useState("signup");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const isLogin = mode === "login";

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at 60% 30%, #f8e4cc 0%, #efd5ba 45%, #e6ccb0 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Georgia', serif",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes floatRight {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .input-field {
          width: 100%;
          padding: 14px 14px 14px 48px;
          border: 1.5px solid rgba(212, 180, 155, 0.5);
          border-radius: 50px;
          background: rgba(255,255,255,0.75);
          font-size: 15px;
          color: #7a5640;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.25s, box-shadow 0.25s, background 0.25s;
          font-family: 'Georgia', serif;
        }
        .input-field::placeholder { color: #c4a080; }
        .input-field:focus {
          border-color: #E8904A;
          background: rgba(255,255,255,0.92);
          box-shadow: 0 0 0 4px rgba(232,144,74,0.12);
        }
        .sign-btn {
          width: 100%;
          padding: 16px;
          border-radius: 50px;
          border: none;
          background: linear-gradient(135deg, #F4A261 0%, #E07030 100%);
          color: white;
          font-size: 19px;
          font-weight: bold;
          font-family: 'Georgia', serif;
          cursor: pointer;
          letter-spacing: 0.5px;
          box-shadow: 0 5px 20px rgba(224,112,48,0.45), 0 2px 6px rgba(224,112,48,0.2);
          transition: transform 0.15s, box-shadow 0.15s;
        }
        .sign-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(224,112,48,0.55);
        }
        .sign-btn:active { transform: translateY(1px); }
        .google-btn {
          width: 100%;
          padding: 13px;
          border-radius: 50px;
          border: 1.5px solid rgba(212,180,155,0.6);
          background: rgba(255,255,255,0.85);
          font-size: 15px;
          font-weight: 600;
          font-family: 'Georgia', serif;
          color: #555;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: box-shadow 0.2s, transform 0.15s;
        }
        .google-btn:hover {
          box-shadow: 0 4px 14px rgba(0,0,0,0.1);
          transform: translateY(-1px);
        }
        .toggle-link {
          color: #E8904A;
          font-weight: 700;
          cursor: pointer;
          text-decoration: none;
          transition: color 0.2s;
        }
        .toggle-link:hover { color: #E07030; }
      `}</style>

      {/* Sparkles */}
      {[
        {top:"8%",left:"15%",size:7,delay:0},
        {top:"15%",left:"75%",size:5,delay:0.4},
        {top:"25%",left:"5%",size:4,delay:0.8},
        {top:"5%",left:"50%",size:6,delay:0.2},
        {top:"40%",left:"88%",size:5,delay:0.6},
        {top:"60%",left:"92%",size:4,delay:1.0},
        {top:"72%",left:"60%",size:6,delay:0.3},
        {top:"20%",left:"35%",size:4,delay:0.7},
        {top:"55%",left:"8%",size:5,delay:0.5},
        {top:"85%",left:"40%",size:4,delay:0.9},
        {top:"30%",left:"60%",size:5,delay:1.1},
        {top:"10%",left:"88%",size:6,delay:0.15},
      ].map((s, i) => (
        <div key={i} style={{
          position: "absolute",
          width: s.size, height: s.size,
          borderRadius: "50%",
          background: "white",
          top: s.top, left: s.left,
          boxShadow: `0 0 ${s.size * 2}px ${s.size}px rgba(255,255,255,0.7)`,
          animation: `twinkle ${1.8 + (i % 3) * 0.6}s ease-in-out infinite`,
          animationDelay: `${s.delay}s`,
        }} />
      ))}



      {/* ── LEFT SIDE: Realistic Ice Cream Bowl + Strawberries ── */}
      <div style={{display:"none"}}>
        <svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%"}}>
          <defs>
            <radialGradient id="scoop1" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#fff8ee"/>
              <stop offset="50%" stopColor="#f5e6c8"/>
              <stop offset="100%" stopColor="#e8c990"/>
            </radialGradient>
            <radialGradient id="scoop2" cx="38%" cy="32%" r="60%">
              <stop offset="0%" stopColor="#ffd6d6"/>
              <stop offset="45%" stopColor="#f4a0b0"/>
              <stop offset="100%" stopColor="#e06080"/>
            </radialGradient>
            <radialGradient id="scoop3" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#d4b896"/>
              <stop offset="50%" stopColor="#b8896a"/>
              <stop offset="100%" stopColor="#8b5e42"/>
            </radialGradient>
            <radialGradient id="bowl" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#f8f0e8"/>
              <stop offset="60%" stopColor="#e8d5c0"/>
              <stop offset="100%" stopColor="#c8a880"/>
            </radialGradient>
            <radialGradient id="cherry" cx="35%" cy="30%" r="60%">
              <stop offset="0%" stopColor="#ff6060"/>
              <stop offset="100%" stopColor="#cc0020"/>
            </radialGradient>
            <radialGradient id="straw1" cx="35%" cy="28%" r="65%">
              <stop offset="0%" stopColor="#ff7070"/>
              <stop offset="40%" stopColor="#ee2828"/>
              <stop offset="100%" stopColor="#aa0010"/>
            </radialGradient>
            <radialGradient id="straw2" cx="38%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#ff8080"/>
              <stop offset="40%" stopColor="#ee3838"/>
              <stop offset="100%" stopColor="#bb0015"/>
            </radialGradient>
            <filter id="shadow1">
              <feDropShadow dx="2" dy="4" stdDeviation="4" floodColor="rgba(100,50,20,0.3)"/>
            </filter>
            <filter id="shadow2">
              <feDropShadow dx="1" dy="3" stdDeviation="3" floodColor="rgba(100,50,20,0.25)"/>
            </filter>
          </defs>

          {/* === ICE CREAM BOWL === */}
          {/* Bowl body */}
          <ellipse cx="148" cy="210" rx="62" ry="22" fill="url(#bowl)" filter="url(#shadow2)"/>
          <path d="M86 200 Q90 228 148 232 Q206 228 210 200 Z" fill="url(#bowl)"/>
          <path d="M86 200 Q90 225 148 229 Q206 225 210 200" fill="none" stroke="#c8a880" strokeWidth="1.5"/>
          {/* Bowl rim highlight */}
          <ellipse cx="148" cy="200" rx="62" ry="14" fill="#f8f0e8"/>
          <ellipse cx="148" cy="200" rx="62" ry="14" fill="none" stroke="#ddc8a8" strokeWidth="2"/>
          <ellipse cx="135" cy="198" rx="28" ry="5" fill="rgba(255,255,255,0.5)"/>

          {/* Chocolate scoop (back) */}
          <ellipse cx="162" cy="185" rx="40" ry="36" fill="url(#scoop3)" filter="url(#shadow1)"/>
          <ellipse cx="152" cy="174" rx="18" ry="10" fill="rgba(255,255,255,0.15)"/>
          <ellipse cx="155" cy="172" rx="8" ry="4" fill="rgba(255,255,255,0.25)"/>

          {/* Strawberry scoop (middle-left) */}
          <ellipse cx="118" cy="180" rx="38" ry="35" fill="url(#scoop2)" filter="url(#shadow1)"/>
          <ellipse cx="108" cy="168" rx="16" ry="9" fill="rgba(255,255,255,0.2)"/>
          <ellipse cx="111" cy="166" rx="7" ry="3.5" fill="rgba(255,255,255,0.3)"/>

          {/* Vanilla scoop (front-center) */}
          <ellipse cx="143" cy="173" rx="40" ry="36" fill="url(#scoop1)" filter="url(#shadow1)"/>
          <ellipse cx="132" cy="161" rx="17" ry="9" fill="rgba(255,255,255,0.4)"/>
          <ellipse cx="135" cy="159" rx="8" ry="4" fill="rgba(255,255,255,0.55)"/>

          {/* Cherry on top */}
          <circle cx="143" cy="138" r="10" fill="url(#cherry)" filter="url(#shadow2)"/>
          <circle cx="139" cy="134" r="3.5" fill="rgba(255,150,150,0.6)"/>
          <path d="M143 128 Q148 118 155 115" stroke="#2d6e20" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <circle cx="155" cy="114" r="3" fill="#3a8c2a"/>

          {/* Caramel drizzle */}
          <path d="M130 178 Q148 170 165 178 Q175 183 168 190" stroke="#c87820" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8"/>
          <path d="M118 185 Q135 178 155 185" stroke="#d48830" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6"/>

          {/* === STRAWBERRY 1 (large, left) === */}
          <g transform="translate(30, 130) rotate(-15)" filter="url(#shadow1)">
            <ellipse cx="32" cy="38" rx="30" ry="34" fill="url(#straw1)"/>
            {/* Surface texture / shading */}
            <ellipse cx="32" cy="36" rx="28" ry="32" fill="none" stroke="rgba(180,0,20,0.2)" strokeWidth="1"/>
            {/* Seeds */}
            {[[18,22],[26,16],[36,14],[44,20],[48,30],[46,40],[38,47],[28,50],[19,44],[14,34],[20,30],[30,26],[40,26],[46,35]].map(([x,y],i)=>(
              <ellipse key={i} cx={x} cy={y} rx="2" ry="2.5" fill="rgba(255,220,200,0.85)" transform={`rotate(-15,${x},${y})`}/>
            ))}
            {/* Highlight */}
            <ellipse cx="22" cy="22" rx="9" ry="12" fill="rgba(255,255,255,0.25)" transform="rotate(-10,22,22)"/>
            <ellipse cx="20" cy="19" rx="4" ry="5" fill="rgba(255,255,255,0.4)"/>
            {/* Leaves */}
            <path d="M24 6 Q20 -8 14 -12 Q18 -4 24 6Z" fill="#3aaa28"/>
            <path d="M30 4 Q32 -12 38 -14 Q34 -6 30 4Z" fill="#2e9020"/>
            <path d="M36 6 Q44 -6 50 -8 Q44 0 36 6Z" fill="#4ab838"/>
            <path d="M20 8 Q10 -2 6 -8 Q12 -2 20 8Z" fill="#38a025"/>
            <path d="M38 8 Q48 0 54 -4 Q46 2 38 8Z" fill="#35982a"/>
            {/* Leaf center vein */}
            <line x1="30" y1="5" x2="30" y2="-10" stroke="#1e7018" strokeWidth="1" opacity="0.6"/>
          </g>

          {/* === STRAWBERRY 2 (smaller, overlapping) === */}
          <g transform="translate(58, 155) rotate(10)" filter="url(#shadow2)">
            <ellipse cx="24" cy="28" rx="22" ry="25" fill="url(#straw2)"/>
            {[[13,16],[20,11],[28,10],[35,16],[37,24],[34,32],[26,37],[16,35],[10,27],[14,22],[24,18],[32,21]].map(([x,y],i)=>(
              <ellipse key={i} cx={x} cy={y} rx="1.8" ry="2" fill="rgba(255,220,200,0.85)"/>
            ))}
            <ellipse cx="16" cy="16" rx="7" ry="9" fill="rgba(255,255,255,0.22)"/>
            <ellipse cx="15" cy="14" rx="3" ry="4" fill="rgba(255,255,255,0.38)"/>
            <path d="M17 5 Q14 -5 10 -8 Q13 -2 17 5Z" fill="#3aaa28"/>
            <path d="M22 3 Q24 -8 29 -10 Q25 -4 22 3Z" fill="#2e9020"/>
            <path d="M28 5 Q34 -3 38 -5 Q32 1 28 5Z" fill="#4ab838"/>
          </g>

          {/* Mint leaf garnish */}
          <ellipse cx="90" cy="163" rx="7" ry="14" fill="#4dc840" transform="rotate(-40,90,163)" opacity="0.9"/>
          <ellipse cx="78" cy="168" rx="6" ry="11" fill="#38b030" transform="rotate(-60,78,168)" opacity="0.85"/>
          <line x1="85" y1="175" x2="93" y2="154" stroke="#2a8a20" strokeWidth="1.2" opacity="0.7"/>
        </svg>
      </div>

      {/* ── RIGHT SIDE: Realistic Blueberries + Strawberry ── */}
      <div style={{display:"none"}}>
        <svg viewBox="0 0 260 240" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",height:"100%"}}>
          <defs>
            <radialGradient id="bb1" cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#7060c8"/>
              <stop offset="45%" stopColor="#4838a0"/>
              <stop offset="100%" stopColor="#281870"/>
            </radialGradient>
            <radialGradient id="bb2" cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#6858c0"/>
              <stop offset="45%" stopColor="#403090"/>
              <stop offset="100%" stopColor="#241460"/>
            </radialGradient>
            <radialGradient id="bb3" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#7868d0"/>
              <stop offset="45%" stopColor="#5040a8"/>
              <stop offset="100%" stopColor="#2c1c78"/>
            </radialGradient>
            <radialGradient id="rs1" cx="35%" cy="28%" r="65%">
              <stop offset="0%" stopColor="#ff7070"/>
              <stop offset="40%" stopColor="#ee2828"/>
              <stop offset="100%" stopColor="#aa0010"/>
            </radialGradient>
            <filter id="bshadow">
              <feDropShadow dx="2" dy="4" stdDeviation="5" floodColor="rgba(30,10,80,0.35)"/>
            </filter>
            <filter id="rshadow">
              <feDropShadow dx="2" dy="4" stdDeviation="4" floodColor="rgba(100,20,20,0.3)"/>
            </filter>
          </defs>

          {/* === BLUEBERRY CLUSTER === */}
          {/* Blueberry 3 - back right */}
          <g filter="url(#bshadow)">
            <circle cx="175" cy="130" r="38" fill="url(#bb2)"/>
            <ellipse cx="163" cy="116" rx="13" ry="9" fill="rgba(255,255,255,0.18)"/>
            <ellipse cx="160" cy="113" rx="6" ry="4" fill="rgba(255,255,255,0.3)"/>
            {/* Crown/calyx */}
            <path d="M163 94 Q168 88 175 92 Q170 88 175 84 Q180 88 185 92 Q180 88 187 94" stroke="#1a0a50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          </g>

          {/* Blueberry 2 - back left */}
          <g filter="url(#bshadow)">
            <circle cx="128" cy="138" r="36" fill="url(#bb3)"/>
            <ellipse cx="116" cy="124" rx="12" ry="8" fill="rgba(255,255,255,0.18)"/>
            <ellipse cx="114" cy="121" rx="5.5" ry="3.5" fill="rgba(255,255,255,0.3)"/>
            <path d="M116 103 Q121 97 128 101 Q123 97 128 93 Q133 97 138 101 Q133 97 140 103" stroke="#1a0a50" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          </g>

          {/* Blueberry 1 - front center */}
          <g filter="url(#bshadow)">
            <circle cx="152" cy="158" r="40" fill="url(#bb1)"/>
            <ellipse cx="139" cy="143" rx="14" ry="9" fill="rgba(255,255,255,0.2)"/>
            <ellipse cx="136" cy="140" rx="6.5" ry="4" fill="rgba(255,255,255,0.32)"/>
            <path d="M140 118 Q146 111 152 116 Q147 111 152 107 Q157 111 162 116 Q157 111 164 118" stroke="#1a0a50" strokeWidth="2.8" fill="none" strokeLinecap="round"/>
            {/* Subtle surface sheen */}
            <ellipse cx="165" cy="150" rx="8" ry="15" fill="rgba(255,255,255,0.07)" transform="rotate(30,165,150)"/>
          </g>

          {/* === SMALL STRAWBERRY (bottom left) === */}
          <g transform="translate(28, 148) rotate(-12)" filter="url(#rshadow)">
            <ellipse cx="28" cy="32" rx="26" ry="30" fill="url(#rs1)"/>
            {[[15,18],[22,13],[30,12],[37,17],[40,25],[38,33],[30,39],[20,38],[13,30],[16,24],[26,20],[34,22]].map(([x,y],i)=>(
              <ellipse key={i} cx={x} cy={y} rx="2" ry="2.5" fill="rgba(255,215,195,0.88)" transform={`rotate(-12,${x},${y})`}/>
            ))}
            <ellipse cx="19" cy="19" rx="9" ry="11" fill="rgba(255,255,255,0.24)"/>
            <ellipse cx="17" cy="17" rx="4" ry="5" fill="rgba(255,255,255,0.4)"/>
            {/* Leaves */}
            <path d="M20 5 Q16 -7 11 -10 Q15 -3 20 5Z" fill="#3aaa28"/>
            <path d="M26 3 Q28 -10 34 -12 Q29 -5 26 3Z" fill="#2e9020"/>
            <path d="M32 5 Q40 -5 45 -7 Q38 0 32 5Z" fill="#4ab838"/>
            <path d="M16 7 Q8 -1 4 -7 Q10 -1 16 7Z" fill="#38a025"/>
            <line x1="27" y1="4" x2="27" y2="-9" stroke="#1e7018" strokeWidth="1.2" opacity="0.6"/>
          </g>

          {/* Mint leaves near blueberries */}
          <ellipse cx="112" cy="173" rx="8" ry="15" fill="#4dc840" transform="rotate(30,112,173)" opacity="0.85"/>
          <ellipse cx="122" cy="180" rx="7" ry="12" fill="#38b030" transform="rotate(50,122,180)" opacity="0.8"/>
          <line x1="118" y1="185" x2="110" y2="162" stroke="#2a8a20" strokeWidth="1.2" opacity="0.65"/>
        </svg>
      </div>

      {/* Main Card */}
      <div style={{
        background: "rgba(255,255,255,0.82)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderRadius: "36px",
        padding: "44px 38px 38px",
        width: "100%",
        maxWidth: "390px",
        boxShadow: "0 25px 70px rgba(160,100,50,0.18), 0 4px 16px rgba(160,100,50,0.1), inset 0 1px 0 rgba(255,255,255,0.8)",
        position: "relative",
        animation: "fadeSlideUp 0.55s cubic-bezier(0.22,1,0.36,1) forwards",
        zIndex: 10,
        border: "1px solid rgba(255,255,255,0.6)",
      }}>

        {/* Brand Badge */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "26px" }}>
          <div style={{
            background: "linear-gradient(135deg, #F4A261 0%, #E07030 100%)",
            borderRadius: "20px",
            padding: "11px 36px",
            boxShadow: "0 4px 16px rgba(224,112,48,0.4), inset 0 1px 0 rgba(255,255,255,0.3)",
            border: "2px solid rgba(255,255,255,0.5)",
            position: "relative",
          }}>
            {/* Badge outline effect */}
            <div style={{
              position: "absolute", inset: "-3px", borderRadius: "22px",
              border: "1.5px solid rgba(224,112,48,0.3)",
              pointerEvents: "none",
            }} />
            <span style={{
              color: "#2d1005",
              fontSize: "23px",
              fontWeight: "800",
              fontStyle: "italic",
              letterSpacing: "0.3px",
            }}>Super Scooper</span>
          </div>
        </div>

        {/* Title */}
        <h1 style={{
          textAlign: "center",
          margin: "0 0 28px",
          fontSize: "27px",
          fontWeight: "700",
          color: "#E8904A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
        }}>
          {isLogin ? "Welcome Back!" : "Join Us!"} <span style={{ fontSize: "26px" }}>🍦</span>
        </h1>

        {/* Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {!isLogin && (
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: "17px", top: "50%", transform: "translateY(-50%)", lineHeight: 0, pointerEvents: "none" }}>
                <UserIcon />
              </span>
              <input
                className="input-field"
                type="text"
                placeholder="Full Name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
            </div>
          )}

          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: "17px", top: "50%", transform: "translateY(-50%)", lineHeight: 0, pointerEvents: "none" }}>
              <MailIcon />
            </span>
            <input
              className="input-field"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: "17px", top: "50%", transform: "translateY(-50%)", lineHeight: 0, pointerEvents: "none" }}>
              <LockIcon />
            </span>
            <input
              className="input-field"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
            />
          </div>

          {isLogin && (
            <div style={{ textAlign: "right", marginTop: "-6px" }}>
              <span className="toggle-link" style={{ fontSize: "13px", fontWeight: "600" }}>
                Forgot password?
              </span>
            </div>
          )}

          <div style={{ marginTop: "6px" }}>
            <button className="sign-btn">
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </div>
        </div>

        {/* Divider */}
        <div style={{
          display: "flex", alignItems: "center", gap: "14px",
          margin: "22px 0 16px",
          color: "#c4a080", fontSize: "13px", letterSpacing: "1px",
        }}>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, transparent, #e8d5c0)" }} />
          OR
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to left, transparent, #e8d5c0)" }} />
        </div>

        {/* Google Button */}
        <button className="google-btn">
          <GoogleIcon />
          Continue with Google
        </button>

        {/* Footer toggle */}
        <p style={{
          textAlign: "center",
          marginTop: "22px",
          marginBottom: 0,
          fontSize: "14px",
          color: "#a08070",
        }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span className="toggle-link" onClick={() => setMode(isLogin ? "signup" : "login")}>
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}