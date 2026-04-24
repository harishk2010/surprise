import { useState, useEffect, useRef } from "react";

const STARS = Array.from({ length: 140 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2.5 + 0.5,
  delay: Math.random() * 5,
  duration: Math.random() * 3 + 2,
}));

const SPARKLES = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  delay: Math.random() * 5,
}));

const ORBS = [
  { x: 15, y: 20, size: 200, color: "rgba(100,30,180,0.13)", blur: 70 },
  { x: 82, y: 68, size: 240, color: "rgba(240,160,20,0.07)", blur: 90 },
  { x: 48, y: 88, size: 160, color: "rgba(60,10,120,0.11)", blur: 55 },
];

const HINTS = [
  "",
  "Hmm… think harder 🤔",
  "It's a number close to your heart…",
  "Think about a very special year ✨",
  "Almost there — what year matters most?",
];

export default function MJSurprise() {
  const [input, setInput] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [shake, setShake] = useState(false);
  const [wrongCount, setWrongCount] = useState(0);
  const [revealing, setRevealing] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [glitch, setGlitch] = useState(false);
  const [hint, setHint] = useState("");
  const inputRef = useRef(null);

  const handleKey = (e) => { if (e.key === "Enter") attempt(); };

  const attempt = () => {
    if (input === "2929") {
      setHint("");
      setGlitch(true);
      setTimeout(() => {
        setRevealing(true);
        setTimeout(() => {
          setUnlocked(true);
          setTimeout(() => setShowContent(true), 200);
        }, 900);
      }, 300);
    } else {
      setShake(true);
      const next = Math.min(wrongCount + 1, HINTS.length - 1);
      setWrongCount(next);
      setHint(HINTS[next]);
      setInput("");
      setTimeout(() => setShake(false), 600);
    }
  };

  useEffect(() => {
    if (inputRef.current && !unlocked) inputRef.current.focus();
  }, [unlocked]);

  return (
    <div style={{ fontFamily: "'Playfair Display', serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Cormorant+Garamond:wght@300;400;600;700&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        :root {
          --gold:#f0c040; --gold2:#ffd700; --deep:#060410;
          --purple:#180a30; --glow:rgba(240,192,64,0.5);
        }
        body { background:var(--deep); }

        .stage {
          min-height:100vh;
          background:radial-gradient(ellipse at 50% 20%, #1e0a38 0%, #060410 65%);
          display:flex; align-items:center; justify-content:center;
          overflow:hidden; position:relative;
        }

        .star {
          position:absolute; border-radius:50%; background:white;
          animation:twinkle var(--dur) var(--del) infinite ease-in-out;
          pointer-events:none;
        }
        @keyframes twinkle {
          0%,100%{opacity:0.08;transform:scale(1);}
          50%{opacity:1;transform:scale(1.5);}
        }

        .sparkle {
          position:absolute; width:7px; height:7px; pointer-events:none;
          animation:sp var(--sp-dur) var(--sp-del) infinite ease-in-out;
        }
        .sparkle::before,.sparkle::after{
          content:'';position:absolute;background:var(--gold);border-radius:2px;
        }
        .sparkle::before{width:100%;height:2px;top:2.5px;left:0;}
        .sparkle::after{height:100%;width:2px;left:2.5px;top:0;}
        @keyframes sp{
          0%,100%{opacity:0;transform:scale(0) rotate(0deg);}
          45%,55%{opacity:1;transform:scale(1) rotate(45deg);}
        }

        .orb{position:absolute;border-radius:50%;pointer-events:none;
          animation:orb-pulse 7s ease-in-out infinite;}
        @keyframes orb-pulse{
          0%,100%{transform:translate(-50%,-50%) scale(1);opacity:0.7;}
          50%{transform:translate(-50%,-50%) scale(1.18);opacity:1;}
        }

        /* LOCK SCREEN */
        .lock-screen{
          display:flex;flex-direction:column;align-items:center;gap:28px;
          z-index:10;animation:rise 1.4s cubic-bezier(0.16,1,0.3,1) forwards;
          max-width:400px;width:100%;padding:20px;
        }
        .lock-screen.glitch{animation:glitch-out 0.38s ease forwards;}
        @keyframes rise{from{opacity:0;transform:translateY(30px);}to{opacity:1;transform:translateY(0);}}
        @keyframes glitch-out{
          0%{transform:translateX(0) skewX(0);filter:brightness(1);opacity:1;}
          20%{transform:translateX(-12px) skewX(-4deg);filter:brightness(2.5) hue-rotate(80deg);}
          40%{transform:translateX(12px) skewX(4deg);filter:brightness(0.3) hue-rotate(200deg);}
          70%{transform:translateX(-6px) skewY(2deg);filter:brightness(4) hue-rotate(300deg);}
          100%{transform:scale(1.1);opacity:0;}
        }

        .mystery-orb-circle{
          width:88px;height:88px;border-radius:50%;
          background:radial-gradient(circle at 38% 32%, rgba(255,255,255,0.15), transparent 60%),
                     conic-gradient(from 0deg,#4a1a8a,#9040e0,#f0c040,#9040e0,#4a1a8a);
          box-shadow:0 0 0 1px rgba(240,192,64,0.3),0 0 30px 8px rgba(120,40,200,0.55),
                     0 0 70px 20px rgba(240,192,64,0.15);
          animation:orb-spin 8s linear infinite, pulse-orb 3s ease-in-out infinite;
          display:flex;align-items:center;justify-content:center;font-size:32px;
        }
        @keyframes orb-spin{from{filter:hue-rotate(0deg);}to{filter:hue-rotate(360deg);}}
        @keyframes pulse-orb{
          0%,100%{box-shadow:0 0 0 1px rgba(240,192,64,0.3),0 0 30px 8px rgba(120,40,200,0.55),0 0 70px 20px rgba(240,192,64,0.15);}
          50%{box-shadow:0 0 0 2px rgba(240,192,64,0.6),0 0 50px 16px rgba(120,40,200,0.75),0 0 110px 40px rgba(240,192,64,0.25);}
        }

        .lock-title{text-align:center;}
        .lock-title .eyebrow{
          font-family:'Cormorant Garamond',serif;font-size:11px;letter-spacing:7px;
          text-transform:uppercase;color:rgba(240,192,64,0.65);display:block;margin-bottom:10px;
        }
        .lock-title h1{
          font-size:clamp(30px,6vw,52px);font-weight:900;font-style:italic;color:white;
          text-shadow:0 0 40px rgba(140,60,220,0.5),0 2px 0 rgba(0,0,0,0.6);line-height:1;
        }
        .lock-title h1 span{color:var(--gold);text-shadow:0 0 20px var(--glow),0 0 50px var(--glow);}
        .lock-subtitle{
          font-family:'Cormorant Garamond',serif;font-size:13px;color:rgba(255,255,255,0.38);
          letter-spacing:4px;text-transform:uppercase;margin-top:8px;
        }

        .secret-box{
          width:100%;background:rgba(255,255,255,0.03);
          border:1px solid rgba(240,192,64,0.22);border-radius:22px;
          padding:30px 36px;text-align:center;backdrop-filter:blur(24px);
          box-shadow:0 0 80px rgba(120,40,200,0.1),inset 0 1px 0 rgba(255,255,255,0.07);
        }
        .sbox-label{
          font-family:'Cormorant Garamond',serif;font-size:11px;letter-spacing:4px;
          text-transform:uppercase;color:rgba(240,192,64,0.6);margin-bottom:6px;
        }
        .sbox-desc{
          font-family:'Cormorant Garamond',serif;font-size:15px;color:rgba(255,255,255,0.32);
          margin-bottom:24px;line-height:1.5;
        }

        .pin-row{display:flex;gap:14px;justify-content:center;margin-bottom:22px;}
        .pin-dot{
          width:14px;height:14px;border-radius:50%;
          border:2px solid rgba(240,192,64,0.38);transition:all 0.25s;
        }
        .pin-dot.filled{
          background:var(--gold);border-color:var(--gold);
          box-shadow:0 0 12px var(--glow),0 0 24px rgba(240,192,64,0.3);
          transform:scale(1.18);
        }

        .pw-input{
          width:100%;background:rgba(255,255,255,0.05);
          border:1.5px solid rgba(240,192,64,0.32);border-radius:14px;
          padding:14px 18px;font-family:'Cormorant Garamond',serif;
          font-size:26px;font-weight:600;color:var(--gold2);text-align:center;
          letter-spacing:14px;outline:none;caret-color:var(--gold);
          transition:border-color 0.2s,box-shadow 0.2s;margin-bottom:6px;
        }
        .pw-input::placeholder{letter-spacing:3px;font-size:14px;color:rgba(255,255,255,0.18);}
        .pw-input:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(240,192,64,0.12),0 0 24px rgba(240,192,64,0.1);}
        .pw-input.shake{animation:shake 0.5s ease;border-color:#ff5555;box-shadow:0 0 0 3px rgba(255,80,80,0.18);}
        @keyframes shake{
          0%,100%{transform:translateX(0);}15%{transform:translateX(-10px);}
          30%{transform:translateX(10px);}45%{transform:translateX(-7px);}
          60%{transform:translateX(7px);}80%{transform:translateX(-4px);}
        }

        .hint-text{
          font-family:'Cormorant Garamond',serif;font-size:13px;
          color:rgba(240,192,64,0.65);letter-spacing:1px;
          height:20px;margin-bottom:14px;animation:hint-in 0.4s ease;
        }
        @keyframes hint-in{from{opacity:0;transform:translateY(-5px);}to{opacity:1;transform:translateY(0);}}

        .unlock-btn{
          width:100%;padding:14px;
          background:linear-gradient(100deg,#8020d0,#c060f0,#f0c040,#c060f0,#8020d0);
          background-size:300% 100%;border:none;border-radius:14px;
          font-family:'Cormorant Garamond',serif;font-size:13px;font-weight:700;
          letter-spacing:4px;text-transform:uppercase;color:white;cursor:pointer;
          transition:transform 0.2s,box-shadow 0.2s;
          animation:btn-shimmer 4s ease infinite;text-shadow:0 1px 3px rgba(0,0,0,0.4);
        }
        @keyframes btn-shimmer{0%{background-position:200% 0;}100%{background-position:-200% 0;}}
        .unlock-btn:hover{transform:translateY(-3px);box-shadow:0 10px 36px rgba(140,60,220,0.5),0 0 20px rgba(240,192,64,0.2);}

        /* FLASH */
        .flash-overlay{
          position:fixed;inset:0;z-index:100;pointer-events:none;
          background:radial-gradient(ellipse at 50% 50%,#ffffff,#f0c040);
          animation:flash 0.9s ease forwards;
        }
        @keyframes flash{0%{opacity:0;}25%{opacity:1;}100%{opacity:0;}}

        /* REVEAL SCREEN */
        .reveal-screen{
          z-index:10;display:flex;flex-direction:column;align-items:center;
          max-width:500px;width:100%;padding:20px;
          animation:reveal-rise 1.1s cubic-bezier(0.16,1,0.3,1) forwards;
        }
        @keyframes reveal-rise{
          from{opacity:0;transform:scale(0.65) translateY(80px);}
          to{opacity:1;transform:scale(1) translateY(0);}
        }

        .confetti-top{font-size:26px;letter-spacing:8px;margin-bottom:18px;animation:bounce 2s ease-in-out infinite;}
        @keyframes bounce{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}

        .ticket{
          width:100%;
          background:linear-gradient(155deg,#0c0820 0%,#1c0e38 50%,#0c0820 100%);
          border-radius:26px;overflow:hidden;
          box-shadow:0 40px 100px rgba(0,0,0,0.9),0 0 0 1px rgba(240,192,64,0.22),
                     0 0 80px rgba(140,40,200,0.14);
          position:relative;
        }
        .ticket::before{
          content:'';position:absolute;inset:0;pointer-events:none;
          background:repeating-linear-gradient(-45deg,transparent,transparent 14px,
            rgba(240,192,64,0.016) 14px,rgba(240,192,64,0.016) 15px);
        }

        .ticket-video-wrap{
          position:relative;width:100%;aspect-ratio:16/9;background:#000;overflow:hidden;
        }
        .ticket-video-wrap iframe{width:100%;height:100%;border:none;display:block;}
        .video-top-label{
          position:absolute;top:12px;left:0;right:0;text-align:center;
          font-family:'Cormorant Garamond',serif;font-size:11px;letter-spacing:6px;
          text-transform:uppercase;color:rgba(240,192,64,0.8);
          text-shadow:0 1px 8px rgba(0,0,0,0.9);pointer-events:none;z-index:2;
        }
        .video-badge{
          position:absolute;top:10px;right:12px;
          background:linear-gradient(135deg,#f0c040,#c88000);
          color:#0a0608;font-family:'Cormorant Garamond',serif;
          font-size:10px;font-weight:800;letter-spacing:2px;text-transform:uppercase;
          padding:4px 12px;border-radius:20px;z-index:2;
          box-shadow:0 2px 12px rgba(240,192,64,0.5);
        }

        .tear-divider{
          position:relative;display:flex;align-items:center;padding:0 20px;
        }
        .tear-divider::before{content:'';flex:1;height:1px;background:linear-gradient(to right,transparent,rgba(240,192,64,0.32));}
        .tear-divider::after{content:'';flex:1;height:1px;background:linear-gradient(to left,transparent,rgba(240,192,64,0.32));}
        .notch-mid{width:30px;height:15px;background:#060410;border-radius:0 0 20px 20px;border:1px solid rgba(240,192,64,0.22);border-top:none;margin:0 8px;}
        .notch-l,.notch-r{position:absolute;width:22px;height:22px;background:#060410;border-radius:50%;border:1px solid rgba(240,192,64,0.22);top:-11px;}
        .notch-l{left:-11px;}.notch-r{right:-11px;}

        .ticket-body{padding:20px 28px 26px;}

        .film-title{
          font-size:clamp(26px,5vw,40px);font-weight:900;font-style:italic;
          color:white;line-height:0.95;margin-bottom:4px;
          text-shadow:0 2px 20px rgba(240,192,64,0.2);
        }
        .film-title .gold{color:var(--gold);}
        .film-tagline{
          font-family:'Cormorant Garamond',serif;font-size:11px;letter-spacing:5px;
          text-transform:uppercase;color:rgba(240,192,64,0.5);margin-bottom:20px;
        }

        .details-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px;margin-bottom:10px;}
        .dlabel{font-family:'Cormorant Garamond',serif;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:rgba(240,192,64,0.42);margin-bottom:2px;}
        .dvalue{font-family:'Cormorant Garamond',serif;font-size:15px;font-weight:700;color:white;}
        .dvalue.seats{color:var(--gold);font-size:20px;letter-spacing:2px;text-shadow:0 0 14px rgba(240,192,64,0.6);}

        .tear-line{border-top:2px dashed rgba(240,192,64,0.18);margin:16px -28px 16px;}

        .barcode{display:flex;gap:2px;align-items:flex-end;justify-content:center;margin-bottom:10px;}
        .bar{background:var(--gold);border-radius:1px;opacity:0.55;}
        .serial{text-align:center;font-family:'Cormorant Garamond',serif;font-size:10px;letter-spacing:5px;color:rgba(240,192,64,0.32);text-transform:uppercase;}

        .floating-note{position:absolute;font-size:22px;pointer-events:none;animation:fn var(--fn-dur) var(--fn-del) infinite ease-in-out;}
        @keyframes fn{0%,100%{transform:translateY(0) rotate(-6deg);opacity:0.22;}50%{transform:translateY(-28px) rotate(6deg);opacity:0.6;}}

        .reveal-msg{margin-top:26px;text-align:center;animation:msg-rise 0.9s 0.7s both ease;}
        @keyframes msg-rise{from{opacity:0;transform:translateY(18px);}to{opacity:1;transform:translateY(0);}}
        .reveal-msg h2{font-size:clamp(20px,4vw,30px);font-weight:900;font-style:italic;color:white;margin-bottom:10px;text-shadow:0 0 24px rgba(140,60,220,0.5);}
        .reveal-msg h2 .gold{color:var(--gold);}
        .reveal-msg p{font-family:'Cormorant Garamond',serif;font-size:16px;color:rgba(255,255,255,0.5);line-height:1.7;max-width:360px;margin:0 auto;}

        .chip-row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px;}
        .chip{background:rgba(120,40,200,0.14);border:1px solid rgba(140,40,200,0.32);border-radius:40px;padding:7px 16px;font-family:'Cormorant Garamond',serif;font-size:12px;letter-spacing:2px;color:rgba(200,140,255,0.88);text-transform:uppercase;}
        .chip.gc{background:rgba(240,192,64,0.09);border:1px solid rgba(240,192,64,0.32);color:var(--gold);}
      `}</style>

      <div className="stage">
        {ORBS.map((o,i)=>(
          <div key={i} className="orb" style={{left:`${o.x}%`,top:`${o.y}%`,width:o.size,height:o.size,background:o.color,filter:`blur(${o.blur}px)`,animationDelay:`${i*1.8}s`}} />
        ))}
        {STARS.map(s=>(
          <div key={s.id} className="star" style={{left:`${s.x}%`,top:`${s.y}%`,width:s.size,height:s.size,"--dur":`${s.duration}s`,"--del":`${s.delay}s`}} />
        ))}
        {SPARKLES.map(s=>(
          <div key={s.id} className="sparkle" style={{left:`${s.x}%`,top:`${s.y}%`,"--sp-dur":`${2.5+Math.random()*3}s`,"--sp-del":`${s.delay}s`}} />
        ))}
        {unlocked && ["🎵","🎶","🌟","✨","🎤","⭐","🎊"].map((n,i)=>(
          <div key={i} className="floating-note" style={{left:`${8+i*13}%`,top:`${55+(i%3)*12}%`,"--fn-dur":`${2.2+i*0.35}s`,"--fn-del":`${i*0.4}s`}}>{n}</div>
        ))}

        {revealing && <div className="flash-overlay" />}

        {/* ── LOCK SCREEN ── */}
        {!unlocked && (
          <div className={`lock-screen ${glitch?"glitch":""}`}>
            <div className="mystery-orb-circle">🔮</div>

            <div className="lock-title">
              <span className="eyebrow">✦ &nbsp; Something Awaits You &nbsp; ✦</span>
              <h1>Can You <span>Unlock</span> It?</h1>
              <div className="lock-subtitle">a secret has been kept just for you</div>
            </div>

            <div className="secret-box">
              <div className="sbox-label">🔐 &nbsp; Enter the code</div>
              <div className="sbox-desc">Only those who know the secret number may enter…</div>

              <div className="pin-row">
                {[0,1,2,3].map(i=>(
                  <div key={i} className={`pin-dot ${i<input.length?"filled":""}`} />
                ))}
              </div>

              <input
                ref={inputRef}
                className={`pw-input ${shake?"shake":""}`}
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={input}
                onChange={e=>setInput(e.target.value.replace(/\D/g,""))}
                onKeyDown={handleKey}
                placeholder="••••"
                autoComplete="off"
              />

              <div className="hint-text" key={hint}>{hint}</div>
              <button className="unlock-btn" onClick={attempt}>✦ &nbsp; Unlock the Surprise &nbsp; ✦</button>
            </div>
          </div>
        )}

        {/* ── REVEAL SCREEN ── */}
        {showContent && (
          <div className="reveal-screen">
            <div className="confetti-top">🎉 &nbsp; 🌟 &nbsp; 🎊 &nbsp; 🌟 &nbsp; 🎉</div>

            <div className="ticket">
              {/* MJ YouTube Video */}
              <div className="ticket-video-wrap">
                <div className="video-top-label">★ &nbsp; The King of Pop &nbsp; ★</div>
                <div className="video-badge">ELITE</div>
                <iframe
                  src="https://www.youtube.com/embed/K9OHEEHYDCI?autoplay=1&mute=0&loop=1&playlist=K9OHEEHYDCI&rel=0&modestbranding=1&controls=1&start=92"
                  title="Michael Jackson - Thriller"
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                />
              </div>

              {/* Tear */}
              <div className="tear-divider">
                <div className="notch-l" />
                <div className="notch-mid" />
                <div className="notch-r" />
              </div>

              {/* Body */}
              <div className="ticket-body">
                <div className="film-title">Michael <span className="gold">Jackson</span></div>
                <div className="film-tagline">★ &nbsp; The Legend Lives On &nbsp; ★</div>

                <div className="details-grid">
                  <div>
                    <div className="dlabel">Theatre</div>
                    <div className="dvalue">Sathyam Theatre</div>
                  </div>
                  <div>
                    <div className="dlabel">Screen</div>
                    <div className="dvalue">Sathyam Screen</div>
                  </div>
                  <div>
                    <div className="dlabel">City</div>
                    <div className="dvalue">Chennai 🎬</div>
                  </div>
                  <div>
                    <div className="dlabel">Class</div>
                    <div className="dvalue">Elite ✦</div>
                  </div>
                  <div style={{gridColumn:"1/-1"}}>
                    <div className="dlabel">Seats</div>
                    <div className="dvalue seats">F12 &nbsp;·&nbsp; F13</div>
                  </div>
                </div>

                <div className="tear-line" />

                <div className="barcode">
                  {Array.from({length:44},(_,i)=>(
                    <div key={i} className="bar" style={{width:i%3===0?3:1.5, height:18+(i%5)*7}} />
                  ))}
                </div>
                <div className="serial">MJ · 2029 · ELITE · F12–F13 · SATHYAM · CHENNAI</div>
              </div>
            </div>

            <div className="reveal-msg">
              <h2>Surprise, <span className="gold">My Star!</span> 🎤</h2>
              <p>
                You're about to experience the magic of the King of Pop on the big screen —
                at the iconic Sathyam Theatre, Chennai. Seats F12 &amp; F13, just for us. ✨
              </p>
              <div className="chip-row">
                <span className="chip gc">✦ &nbsp;F12 · F13</span>
                <span className="chip">Sathyam Screen</span>
                <span className="chip">Elite Class</span>
                <span className="chip gc">Chennai 🎬</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
