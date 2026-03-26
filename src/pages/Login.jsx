import { useState } from "react";

const GoogleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 48 48">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
  </svg>
);

const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d4607a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="3"/>
    <path d="M2 7l10 7 10-7"/>
  </svg>
);

const LockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d4607a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="11" width="14" height="10" rx="2"/>
    <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
    <circle cx="12" cy="16" r="1.5" fill="#d4607a" stroke="none"/>
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d4607a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4"/>
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
  </svg>
);

// SVG Strawberry component
const StrawberrySVG = ({ width = 80, style = {} }) => (
  <svg width={width} viewBox="0 0 80 90" xmlns="http://www.w3.org/2000/svg" style={style}>
    <defs>
      <radialGradient id="sg1" cx="35%" cy="28%" r="65%">
        <stop offset="0%" stopColor="#ff7070"/>
        <stop offset="40%" stopColor="#ee2020"/>
        <stop offset="100%" stopColor="#aa0010"/>
      </radialGradient>
    </defs>
    {/* Body */}
    <ellipse cx="40" cy="55" rx="32" ry="34" fill="url(#sg1)"/>
    {/* Seeds */}
    {[[28,40],[38,34],[50,38],[56,50],[52,62],[42,70],[30,68],[22,56],[24,45],[36,48],[48,50]].map(([x,y],i)=>(
      <ellipse key={i} cx={x} cy={y} rx="2.2" ry="2.8" fill="rgba(255,220,200,0.85)" transform={`rotate(-10,${x},${y})`}/>
    ))}
    {/* Highlight */}
    <ellipse cx="28" cy="38" rx="10" ry="14" fill="rgba(255,255,255,0.22)" transform="rotate(-10,28,38)"/>
    <ellipse cx="26" cy="35" rx="4.5" ry="6" fill="rgba(255,255,255,0.38)"/>
    {/* Leaves */}
    <path d="M32 22 Q26 8 18 4 Q24 12 32 22Z" fill="#3aaa28"/>
    <path d="M40 18 Q42 2 50 0 Q44 8 40 18Z" fill="#2e9020"/>
    <path d="M48 22 Q58 8 66 6 Q58 14 48 22Z" fill="#4ab838"/>
    <path d="M26 24 Q14 12 8 6 Q16 14 26 24Z" fill="#38a025"/>
    <path d="M52 24 Q64 14 70 8 Q60 16 52 24Z" fill="#35982a"/>
    <line x1="40" y1="20" x2="40" y2="2" stroke="#1e7018" strokeWidth="1.5" opacity="0.6"/>
  </svg>
);

// SVG Ice Cream Scoops
const IceCreamSVG = () => (
  <svg width="170" viewBox="0 0 170 160" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="psc1" cx="38%" cy="32%" r="60%">
        <stop offset="0%" stopColor="#fff0f5"/>
        <stop offset="50%" stopColor="#f8d0dc"/>
        <stop offset="100%" stopColor="#f0a0b8"/>
      </radialGradient>
      <radialGradient id="psc2" cx="38%" cy="32%" r="60%">
        <stop offset="0%" stopColor="#fff8ee"/>
        <stop offset="50%" stopColor="#f5e6c8"/>
        <stop offset="100%" stopColor="#e8c990"/>
      </radialGradient>
      <radialGradient id="psc3" cx="40%" cy="35%" r="60%">
        <stop offset="0%" stopColor="#ffeef5"/>
        <stop offset="50%" stopColor="#f9c8dc"/>
        <stop offset="100%" stopColor="#f098bc"/>
      </radialGradient>
      <filter id="psh">
        <feDropShadow dx="1" dy="3" stdDeviation="4" floodColor="rgba(180,80,100,0.2)"/>
      </filter>
    </defs>
    {/* Scoop 3 back */}
    <ellipse cx="105" cy="100" rx="42" ry="38" fill="url(#psc3)" filter="url(#psh)"/>
    <ellipse cx="95" cy="88" rx="18" ry="10" fill="rgba(255,255,255,0.3)"/>
    {/* Scoop 2 */}
    <ellipse cx="65" cy="105" rx="40" ry="36" fill="url(#psc1)" filter="url(#psh)"/>
    <ellipse cx="55" cy="93" rx="16" ry="9" fill="rgba(255,255,255,0.35)"/>
    {/* Scoop 1 front */}
    <ellipse cx="88" cy="95" rx="42" ry="38" fill="url(#psc2)" filter="url(#psh)"/>
    <ellipse cx="77" cy="82" rx="18" ry="10" fill="rgba(255,255,255,0.45)"/>
    <ellipse cx="79" cy="80" rx="8" ry="4.5" fill="rgba(255,255,255,0.6)"/>
    {/* Gold sprinkles */}
    <ellipse cx="100" cy="125" rx="5" ry="2" fill="#e8a020" transform="rotate(30,100,125)" opacity="0.8"/>
    <ellipse cx="115" cy="132" rx="4" ry="1.5" fill="#d49010" transform="rotate(-20,115,132)" opacity="0.7"/>
    <ellipse cx="88" cy="130" rx="3" ry="1.5" fill="#f0b030" transform="rotate(50,88,130)" opacity="0.8"/>
  </svg>
);

// SVG Blueberry cluster
const BlueberrySVG = () => (
  <svg width="120" viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="pbb1" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stopColor="#8070d8"/>
        <stop offset="45%" stopColor="#5848b0"/>
        <stop offset="100%" stopColor="#302078"/>
      </radialGradient>
      <radialGradient id="pbb2" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stopColor="#7060c8"/>
        <stop offset="45%" stopColor="#4838a0"/>
        <stop offset="100%" stopColor="#281870"/>
      </radialGradient>
      <filter id="pbsh">
        <feDropShadow dx="1" dy="3" stdDeviation="4" floodColor="rgba(30,10,80,0.3)"/>
      </filter>
    </defs>
    {/* Back blueberry */}
    <circle cx="80" cy="40" r="30" fill="url(#pbb2)" filter="url(#pbsh)"/>
    <circle cx="70" cy="30" r="9" fill="rgba(255,255,255,0.18)"/>
    <path d="M66 14 Q80 11 90 14" stroke="#1a0a50" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
    {/* Left blueberry */}
    <circle cx="40" cy="55" r="30" fill="url(#pbb1)" filter="url(#pbsh)"/>
    <circle cx="30" cy="44" r="9" fill="rgba(255,255,255,0.18)"/>
    <path d="M26 29 Q40 26 50 29" stroke="#1a0a50" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
    {/* Front blueberry */}
    <circle cx="72" cy="68" r="28" fill="url(#pbb1)" filter="url(#pbsh)"/>
    <circle cx="63" cy="58" r="8" fill="rgba(255,255,255,0.18)"/>
    <path d="M58 44 Q72 41 82 44" stroke="#1a0a50" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
  </svg>
);

export default function SuperScooperPink() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const isLogin = mode === "login";

  const sparkles = [
    {top:"6%",left:"12%",s:7,d:0},{top:"14%",left:"78%",s:5,d:0.4},
    {top:"28%",left:"4%",s:5,d:0.8},{top:"8%",left:"48%",s:4,d:0.2},
    {top:"42%",left:"90%",s:6,d:0.6},{top:"62%",left:"94%",s:4,d:1.0},
    {top:"75%",left:"6%",s:5,d:0.3},{top:"18%",left:"32%",s:4,d:0.7},
    {top:"55%",left:"6%",s:6,d:0.5},{top:"88%",left:"45%",s:4,d:0.9},
    {top:"33%",left:"62%",s:5,d:1.1},{top:"10%",left:"90%",s:6,d:0.15},
  ];

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "radial-gradient(ellipse at 50% 40%, #ffb6cb 0%, #f9a0be 30%, #f080a8 60%, #e8609a 100%)",
      fontFamily: "'Georgia', serif",
      position: "relative",
      overflow: "hidden",
      padding: "20px",
    }}>
      <style>{`
        @keyframes twinkle {
          0%,100%{opacity:0.25;transform:scale(1);}
          50%{opacity:1;transform:scale(1.8);}
        }
        @keyframes float {
          0%,100%{transform:translateY(0);}
          50%{transform:translateY(-10px);}
        }
        @keyframes floatR {
          0%,100%{transform:translateY(0);}
          50%{transform:translateY(-7px);}
        }
        @keyframes fadeUp {
          from{opacity:0;transform:translateY(18px);}
          to{opacity:1;transform:translateY(0);}
        }
        .p-input {
          width:100%;
          padding:15px 15px 15px 50px;
          border:1.5px solid rgba(240,160,185,0.5);
          border-radius:50px;
          background:rgba(255,255,255,0.9);
          font-size:15px;
          color:#9a3060;
          outline:none;
          box-sizing:border-box;
          font-family:'Georgia',serif;
          transition:border-color 0.2s,box-shadow 0.2s;
        }
        .p-input::placeholder{color:#d490b0;}
        .p-input:focus{
          border-color:#e8507a;
          box-shadow:0 0 0 3px rgba(232,80,122,0.15);
        }
        .p-btn {
          width:100%;
          padding:16px;
          border:none;
          border-radius:50px;
          background:linear-gradient(135deg,#f07090 0%,#e83060 100%);
          color:white;
          font-size:18px;
          font-weight:bold;
          font-family:'Georgia',serif;
          cursor:pointer;
          letter-spacing:0.5px;
          box-shadow:0 6px 20px rgba(232,48,96,0.4);
          transition:transform 0.15s,box-shadow 0.15s;
        }
        .p-btn:hover{transform:translateY(-2px);box-shadow:0 8px 25px rgba(232,48,96,0.5);}
        .p-btn:active{transform:translateY(0);}
        .g-btn {
          width:100%;
          padding:14px;
          border:1.5px solid rgba(240,180,200,0.6);
          border-radius:50px;
          background:white;
          font-size:15px;
          font-weight:700;
          font-family:'Georgia',serif;
          color:#444;
          cursor:pointer;
          display:flex;
          align-items:center;
          justify-content:center;
          gap:10px;
          transition:box-shadow 0.2s,transform 0.15s;
          box-shadow:0 2px 8px rgba(0,0,0,0.06);
        }
        .g-btn:hover{box-shadow:0 4px 16px rgba(0,0,0,0.1);transform:translateY(-1px);}
        .p-link{color:#e04070;font-weight:700;cursor:pointer;transition:color 0.2s;}
        .p-link:hover{color:#c02050;}
      `}</style>

      {/* Sparkles */}
      {sparkles.map((sp,i)=>(
        <div key={i} style={{
          position:"absolute",
          width:sp.s,height:sp.s,
          borderRadius:"50%",
          background:"white",
          top:sp.top,left:sp.left,
          boxShadow:`0 0 ${sp.s*2}px ${sp.s}px rgba(255,255,255,0.7)`,
          animation:`twinkle ${1.8+(i%3)*0.6}s ease-in-out infinite`,
          animationDelay:`${sp.d}s`,
        }}/>
      ))}



      {/* ── CARD ── */}
      <div style={{
        background:"rgba(255,245,250,0.88)",
        backdropFilter:"blur(16px)",
        WebkitBackdropFilter:"blur(16px)",
        borderRadius:"36px",
        padding:"20px 36px 36px",
        width:"100%",
        maxWidth:"400px",
        boxShadow:"0 24px 65px rgba(200,60,100,0.18), 0 4px 18px rgba(200,60,100,0.1), inset 0 1px 0 rgba(255,255,255,0.9)",
        position:"relative",
        animation:"fadeUp 0.55s cubic-bezier(0.22,1,0.36,1) forwards",
        zIndex:10,
        border:"1px solid rgba(255,200,220,0.6)",
      }}>

        {/* Logo Badge — sits at top of card */}
        <div style={{display:"flex",justifyContent:"center",marginBottom:"22px"}}>
          <div style={{
            background:"linear-gradient(135deg,#F4A261 0%,#E07030 100%)",
            borderRadius:"18px",
            padding:"10px 32px",
            boxShadow:"0 4px 16px rgba(224,112,48,0.4),inset 0 1px 0 rgba(255,255,255,0.3)",
            border:"2px solid rgba(255,255,255,0.5)",
            position:"relative",
          }}>
            <div style={{
              position:"absolute",inset:"-3px",borderRadius:"20px",
              border:"1.5px solid rgba(224,112,48,0.3)",pointerEvents:"none",
            }}/>
            <span style={{
              color:"#2d1005",fontSize:"22px",fontWeight:"800",
              fontStyle:"italic",letterSpacing:"0.3px",
            }}>Super Scooper</span>
          </div>
        </div>

        {/* Divider line */}
        <div style={{height:"1px",background:"linear-gradient(to right,transparent,rgba(240,160,185,0.4),transparent)",marginBottom:"20px"}}/>

        {/* Title */}
        <h1 style={{
          textAlign:"center",margin:"0 0 8px",
          fontSize:"27px",fontWeight:"700",
          color:"#c0305a",
          display:"flex",alignItems:"center",justifyContent:"center",gap:"8px",
        }}>
          {isLogin ? "Welcome Back" : "Join Us!"} <span style={{fontSize:"26px"}}>{isLogin ? "💝" : "🍦"}</span>
        </h1>

        {/* Divider line */}
        <div style={{height:"1px",background:"linear-gradient(to right,transparent,rgba(240,160,185,0.4),transparent)",margin:"16px 0 22px"}}/>

        {/* Form fields */}
        <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
          {!isLogin && (
            <div style={{position:"relative"}}>
              <span style={{position:"absolute",left:"17px",top:"50%",transform:"translateY(-50%)",lineHeight:0,pointerEvents:"none"}}>
                <UserIcon/>
              </span>
              <input className="p-input" type="text" placeholder="Full Name"
                value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
            </div>
          )}

          <div style={{position:"relative"}}>
            <span style={{position:"absolute",left:"17px",top:"50%",transform:"translateY(-50%)",lineHeight:0,pointerEvents:"none"}}>
              <MailIcon/>
            </span>
            <input className="p-input" type="email" placeholder="Email Address"
              value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
          </div>

          <div style={{position:"relative"}}>
            <span style={{position:"absolute",left:"17px",top:"50%",transform:"translateY(-50%)",lineHeight:0,pointerEvents:"none"}}>
              <LockIcon/>
            </span>
            <input className="p-input" type="password" placeholder="Password"
              value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
          </div>

          <div style={{marginTop:"6px"}}>
            <button className="p-btn">{isLogin ? "Login" : "Sign Up"}</button>
          </div>
        </div>

        {/* Divider OR */}
        <div style={{
          display:"flex",alignItems:"center",gap:"14px",
          margin:"20px 0 16px",
          color:"#c090a8",fontSize:"13px",letterSpacing:"1px",fontWeight:"600",
        }}>
          <div style={{flex:1,height:"1px",background:"linear-gradient(to right,transparent,rgba(230,160,185,0.5))"}}/>
          OR
          <div style={{flex:1,height:"1px",background:"linear-gradient(to left,transparent,rgba(230,160,185,0.5))"}}/>
        </div>

        {/* Google button */}
        <button className="g-btn">
          <GoogleIcon/>
          Continue with Google
        </button>

        {/* Toggle */}
        <p style={{textAlign:"center",marginTop:"20px",marginBottom:0,fontSize:"14px",color:"#b08090"}}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span className="p-link" onClick={()=>setMode(isLogin?"signup":"login")}>
            {isLogin ? "Sign up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}