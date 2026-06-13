import Link from "next/link";
import Image from "next/image";

export default function LandingPage() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#FFFFFF",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      color: "#0A0A0F",
      overflowX: "hidden",
    }}>
      {/* ── Global micro-animations ────────────────────────── */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .fade-up { animation: fadeInUp 0.7s ease both; }
        .nav-link {
          position: relative;
          transition: color 0.2s ease;
        }
        .nav-link::after {
          content: "";
          position: absolute; left: 0; bottom: -4px;
          width: 0%; height: 1.5px;
          background: #fb8500;
          transition: width 0.25s ease;
        }
        .nav-link:hover {
          color: #0A0A0F !important;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .btn-anim {
          transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
        }
        .btn-anim:hover {
          transform: translateY(-2px) scale(1.015);
        }
        .btn-anim:active {
          transform: translateY(0) scale(0.98);
        }
        .feature-card {
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease, border-color 0.35s ease;
        }
        .feature-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 36px rgba(251,133,0,0.12);
          border-color: #FFD9AD !important;
        }
        .icon-pop {
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .feature-card:hover .icon-pop {
          transform: scale(1.12) rotate(-4deg);
        }
        .float-anim {
          animation: floatY 4s ease-in-out infinite;
        }
        .avatar-stack > div {
          transition: transform 0.25s ease;
        }
        .avatar-stack:hover > div {
          transform: translateY(-3px);
        }
        .trusted-logo {
          height: 36px;
          object-fit: contain;
          filter: grayscale(100%) opacity(60%);
          transition: filter 0.3s ease, transform 0.3s ease;
        }
        .trusted-logo:hover {
          filter: grayscale(0%) opacity(100%);
          transform: scale(1.05);
        }
        @media (max-width: 900px) {
          .nav-container { padding: 16px 20px !important; }
          .nav-links { display: none !important; }
          .hero-section { padding: 40px 20px 0 !important; }
          .logo-strip { padding: 24px 20px !important; }
          .stats-section { padding: 40px 20px !important; }
          .stats-grid { grid-template-columns: 1fr !important; gap: 12px !important; }
          .stats-grid > div { border-right: none !important; border-bottom: 1px solid #FBE9D8; padding: 24px 0 !important; }
          .stats-grid > div:last-child { border-bottom: none !important; }
          .features-section { padding: 0 20px 40px !important; }
          .features-grid { grid-template-columns: 1fr !important; }
          .features-grid .feature-card:first-child { grid-row: span 1 !important; }
          .how-grid { grid-template-columns: 1fr !important; }
          .how-card:hover { transform: scale(1.02) !important; }
          .how-section { padding: 60px 20px !important; }
          .cta-section { padding: 40px 20px 60px !important; }
          .cta-card { padding: 40px 20px !important; }
          .footer-container { flex-direction: column; gap: 16px; padding: 24px 20px !important; text-align: center; }
          .mockup-wrapper { padding: 20px 0 0 !important; overflow-x: auto; max-width: 100vw; }
          .mockup-inner { min-width: 800px; padding: 0 20px; }
        }
      ` }} />
      <nav className="nav-container" style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "18px 48px", maxWidth: 1100, margin: "0 auto",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{
            width: 32, height: 32, background: "#fb8500", borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.3px" }}>Fastta</span>
        </div>

        <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {["Features", "How it works", "Pricing"].map((item) => (
            <span key={item} className="nav-link" style={{ fontSize: 14, color: "#6B6B8A", cursor: "pointer" }}>{item}</span>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Link href="/login" className="btn-anim" style={{
            fontSize: 14, color: "#0A0A0F", textDecoration: "none",
            padding: "8px 16px", borderRadius: 8,
            border: "1px solid #FBE4D2",
          }}>Sign in</Link>
          <Link href="/register" className="btn-anim" style={{
            fontSize: 14, fontWeight: 600, color: "white", textDecoration: "none",
            background: "#0A0A0F", padding: "9px 20px", borderRadius: 8,
            display: "flex", alignItems: "center", gap: 6,
          }}>
            Get a Demo
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="hero-section" style={{
        maxWidth: 1100, margin: "0 auto", padding: "60px 48px 0",
        display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
        position: "relative", overflow: "hidden",
      }}>
        {/* Decorative line waves */}
        <svg style={{
          position: "absolute", top: -40, left: "50%", transform: "translateX(-50%)",
          width: "140%", maxWidth: 1600, height: 420, pointerEvents: "none", zIndex: 0,
        }} viewBox="0 0 1400 420" fill="none" preserveAspectRatio="none">
          <path d="M-50 220 C 180 100, 380 340, 620 200 S 1040 60, 1450 240"
            stroke="#ffe3c2" strokeWidth="2" fill="none" />
          <path d="M-50 280 C 200 380, 420 80, 700 260 S 1080 380, 1450 120"
            stroke="#fff4e8" strokeWidth="2" fill="none" />
          <path d="M-50 140 C 220 280, 460 20, 760 160 S 1120 320, 1450 60"
            stroke="#fff7ef" strokeWidth="1.5" fill="none" />
          <path d="M-50 340 C 240 200, 500 400, 820 260 S 1180 60, 1450 320"
            stroke="#fffaf3" strokeWidth="2" fill="none" />
        </svg>

        {/* Badge */}
        <div className="fade-up" style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          background: "#fff4e8", color: "#fb8500",
          fontSize: 12, fontWeight: 600, padding: "5px 12px",
          borderRadius: 20, marginBottom: 28,
          border: "1px solid #ffe3c2", position: "relative", zIndex: 1,
        }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="#fb8500"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          Built exclusively for restaurants
        </div>

        {/* Headline */}
        <h1 className="fade-up" style={{
          fontSize: "clamp(40px, 5.5vw, 68px)", fontWeight: 800,
          lineHeight: 1.08, letterSpacing: "-2.5px", marginBottom: 22,
          maxWidth: 760, color: "#0A0A0F", position: "relative", zIndex: 1,
          animationDelay: "0.1s"
        }}>
          Your Customer deserve<br />
          <span style={{ color: "#fb8500" }}>a better experience.</span>
        </h1>

        <p className="fade-up" style={{
          fontSize: 17, color: "#6B6B8A", lineHeight: 1.75,
          maxWidth: 500, marginBottom: 36, position: "relative", zIndex: 1,
          animationDelay: "0.2s"
        }}>
          Guests scan a QR code, chat with your team, and place orders — no app, no waiting, no missed requests. Real-time, right from the table.
        </p>

        {/* CTAs */}
        <div className="fade-up" style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap", justifyContent: "center", position: "relative", zIndex: 1, animationDelay: "0.3s" }}>
          <Link href="/register" className="btn-anim" style={{
            fontSize: 15, fontWeight: 700, color: "white", textDecoration: "none",
            background: "#fb8500", padding: "14px 30px", borderRadius: 10,
            boxShadow: "0 4px 20px rgba(251,133,0,0.35)",
            display: "flex", alignItems: "center", gap: 7,
          }}>
            Get started free
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
          <Link href="/login" className="btn-anim" style={{
            fontSize: 15, fontWeight: 500, color: "#0A0A0F", textDecoration: "none",
            background: "white", padding: "14px 26px", borderRadius: 10,
            border: "1.5px solid #FBE4D2",
          }}>Sign in to dashboard</Link>
        </div>

        {/* Social proof */}
        <div className="fade-up" style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 56, position: "relative", zIndex: 1, animationDelay: "0.4s" }}>
          <div style={{ display: "flex" }}>
            {["#FFB347","#fb8500","#60A5FA","#F472B6"].map((c, i) => (
              <div key={i} style={{
                width: 28, height: 28, borderRadius: "50%", background: c,
                border: "2px solid white", marginLeft: i > 0 ? -8 : 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 10, fontWeight: 700, color: "white",
              }}>{["A","K","T","B"][i]}</div>
            ))}
          </div>
          <span style={{ fontSize: 13, color: "#6B6B8A" }}>
            <strong style={{ color: "#0A0A0F" }}>4.9</strong> rating · Loved by restaurant owners
          </span>
        </div>

        {/* Product preview */}
        <div className="mockup-wrapper fade-up float-anim" style={{
          width: "100%", maxWidth: 900,
          background: "#FFF9F2", borderRadius: "20px 20px 0 0",
          border: "1px solid #FBE4D2", borderBottom: "none",
          padding: "20px 20px 0",
          boxShadow: "0 -4px 40px rgba(251,133,0,0.08)",
          position: "relative", zIndex: 1,
          animationDelay: "0.5s"
        }}>
          <div className="mockup-inner">
          {/* Browser chrome */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16, paddingBottom: 14, borderBottom: "1px solid #FBE4D2" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F57" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFBD2E" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28C840" }} />
            <div style={{ flex: 1, background: "white", borderRadius: 6, padding: "5px 12px", fontSize: 11, color: "#A0A0BC", border: "1px solid #FBE4D2", maxWidth: 240, margin: "0 auto" }}>
              fastta.io/dashboard
            </div>
          </div>

          {/* Dashboard mockup */}
          <div style={{ display: "flex", gap: 0, borderRadius: "12px 12px 0 0", overflow: "hidden", background: "white", border: "1px solid #FBE4D2", borderBottom: "none" }}>
            {/* Sidebar */}
            <div style={{ width: 180, background: "white", borderRight: "1px solid #FCEFE0", padding: "16px 12px", flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 20, padding: "0 4px" }}>
                <div style={{ width: 24, height: 24, background: "#fb8500", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="11" height="11" fill="none" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700 }}>Fastta</span>
              </div>
              {[
                { label: "Dashboard", active: false },
                { label: "Messages", active: true },
                { label: "Menu", active: false },
                { label: "QR Codes", active: false },
                { label: "Settings", active: false },
              ].map((item) => (
                <div key={item.label} style={{
                  padding: "7px 10px", borderRadius: 7, marginBottom: 2, fontSize: 12,
                  fontWeight: item.active ? 600 : 400,
                  color: item.active ? "#fb8500" : "#6B6B8A",
                  background: item.active ? "#fff4e8" : "transparent",
                  borderLeft: item.active ? "2px solid #fb8500" : "2px solid transparent",
                }}>{item.label}</div>
              ))}
            </div>

            {/* Conversation list */}
            <div style={{ width: 220, borderRight: "1px solid #FCEFE0", background: "white" }}>
              <div style={{ padding: "14px 14px 10px", borderBottom: "1px solid #FCEFE0" }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Messages</div>
                <div style={{ background: "#FFF9F2", borderRadius: 8, padding: "6px 10px", fontSize: 11, color: "#A0A0BC" }}>🔍 Search…</div>
              </div>
              {[
                { name: "Amara O.", table: "Table 4", msg: "Can we get the check?", time: "2m", dot: true, active: true },
                { name: "Kemi A.", table: "Table 7", msg: "Any vegetarian options?", time: "8m", dot: true, active: false },
                { name: "Tunde B.", table: "Walk-in", msg: "One jollof rice please 🙏", time: "22m", dot: false, active: false },
                { name: "Customer #12", table: "Table 2", msg: "Extra napkins needed!", time: "31m", dot: true, active: false },
              ].map((row, i) => (
                <div key={i} style={{
                  display: "flex", gap: 8, padding: "10px 12px",
                  borderBottom: "1px solid #F7F7FC",
                  background: row.active ? "#fff4e8" : "white",
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 9, flexShrink: 0,
                    background: ["#fff4e8","#E6F1FB","#E6F9F2","#FBEAF0"][i],
                    color: ["#fb8500","#185FA5","#0EA66B","#993556"][i],
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 700,
                  }}>{row.name[0]}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 11, fontWeight: 600 }}>{row.name}</span>
                      <span style={{ fontSize: 9, color: "#A0A0BC" }}>{row.time}</span>
                    </div>
                    <div style={{ fontSize: 9, color: "#A0A0BC" }}>{row.table}</div>
                    <div style={{ fontSize: 10, color: "#6B6B8A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{row.msg}</div>
                  </div>
                  {row.dot && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#fb8500", flexShrink: 0, marginTop: 4 }} />}
                </div>
              ))}
            </div>

            {/* Chat panel */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "white" }}>
              <div style={{ padding: "12px 16px", borderBottom: "1px solid #FCEFE0", display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: "#fff4e8", color: "#fb8500", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>A</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>Amara O. · Table 4</div>
                  <div style={{ fontSize: 10, color: "#22C55E", display: "flex", alignItems: "center", gap: 3 }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#22C55E" }} /> Active now
                  </div>
                </div>
                <div style={{ marginLeft: "auto", fontSize: 9, padding: "3px 8px", borderRadius: 10, background: "#E6F9F2", color: "#0EA66B", fontWeight: 600 }}>Open</div>
              </div>
              <div style={{ flex: 1, padding: "14px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { from: "c", text: "Hi! We've been waiting about 20 minutes for our food 😅" },
                  { from: "s", text: "So sorry Amara! Your order is almost ready — 5 more minutes. Sending water now!" },
                  { from: "c", text: "Thanks! Also can we get the check when ready?" },
                ].map((msg, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: msg.from === "s" ? "flex-end" : "flex-start" }}>
                    <div style={{
                      maxWidth: "70%", padding: "8px 11px", borderRadius: 10, fontSize: 10, lineHeight: 1.5,
                      borderBottomLeftRadius: msg.from === "c" ? 2 : 10,
                      borderBottomRightRadius: msg.from === "s" ? 2 : 10,
                      background: msg.from === "c" ? "#fff4e8" : "#fb8500",
                      color: msg.from === "c" ? "#1A1A2E" : "white",
                    }}>{msg.text}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: "10px 14px", borderTop: "1px solid #FCEFE0", display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ flex: 1, fontSize: 10, color: "#A0A0BC" }}>type a message…</div>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: "#fb8500", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="10" height="10" fill="none" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* ── Logo strip ──────────────────────────────────────── */}
      <section className="logo-strip" style={{ background: "#FFF9F2", borderTop: "1px solid #FBE9D8", borderBottom: "1px solid #FBE9D8", padding: "24px 48px", marginTop: 0 }}>
        <div className="fade-up" style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", gap: 32, flexWrap: "wrap", animationDelay: "0.6s" }}>
          <span style={{ fontSize: 11, color: "#A0A0BC", fontWeight: 500, letterSpacing: "0.06em", marginRight: 8 }}>TRUSTED BY RESTAURANTS ACROSS NIGERIA</span>
          {[
            { src: "/trusted/CR-logo.png", alt: "Chicken Republic" },
            { src: "/trusted/Captain-cook%20logo.png", alt: "Captain Cook" },
            { src: "/trusted/Tantalizers%20logo.png", alt: "Tantalizers" },
            { src: "/trusted/Terra-kulture%20logo.png", alt: "Terra Kulture" },
            { src: "/trusted/Yakoyo-logo.jpeg", alt: "Yakoyo" },
          ].map((logo) => (
            <Image key={logo.alt} src={logo.src} alt={logo.alt} className="trusted-logo" width={120} height={36} />
          ))}
        </div>
      </section>

      {/* ── Stats ───────────────────────────────────────────── */}
      <section className="stats-section" style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 48px 60px" }}>
        <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
          {[
            { val: "2 min", sup: "", label: "Average setup time", desc: "Register, generate QR, start receiving messages." },
            { val: "78", sup: "%", label: "Faster order capture", desc: "Drive business success with operational efficiency." },
            { val: "0", sup: " apps", label: "Required by guests", desc: "Guests scan and chat. No download, no friction." },
          ].map((s, i) => (
            <div key={i} className="fade-up" style={{
              padding: "32px 36px",
              borderRight: i < 2 ? "1px solid #FBE9D8" : "none",
              animationDelay: `${i * 0.1}s`
            }}>
              <div style={{ fontSize: 48, fontWeight: 800, letterSpacing: "-2px", color: "#0A0A0F", lineHeight: 1 }}>
                {s.val}<span style={{ fontSize: 24 }}>{s.sup}</span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 10, marginBottom: 6 }}>{s.label}</div>
              <div style={{ fontSize: 13, color: "#6B6B8A", lineHeight: 1.6 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────── */}
      <section className="features-section" style={{ maxWidth: 1100, margin: "0 auto", padding: "0 48px 80px" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "#fff4e8", color: "#fb8500", fontSize: 12, fontWeight: 600,
            padding: "5px 12px", borderRadius: 20, marginBottom: 18, border: "1px solid #ffe3c2",
          }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#fb8500"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            Features
          </div>
          <h2 style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-1px", marginBottom: 12 }}>
            Everything your restaurant needs
          </h2>
          <p style={{ fontSize: 15, color: "#6B6B8A", maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>
            One platform to handle guest communication, orders, and table management — all from a single inbox.
          </p>
        </div>

        <div className="features-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {/* Big feature card */}
          <div className="feature-card" style={{
            gridRow: "span 2", background: "#FFF9F2", borderRadius: 20, padding: "36px 32px",
            border: "1px solid #FBE9D8", display: "flex", flexDirection: "column",
          }}>
            <div className="icon-pop" style={{ width: 44, height: 44, borderRadius: 12, background: "#fb8500", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginBottom: 20 }}>💬</div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 12 }}>Real-time table chat</div>
            <div style={{ fontSize: 14, color: "#6B6B8A", lineHeight: 1.75, marginBottom: 28 }}>
              Every message from a guest appears in your inbox the instant they send it. Staff can reply from any phone or computer — no refresh, no polling, no missed tables.
            </div>
            {/* Mini chat demo */}
            <div style={{ background: "white", borderRadius: 14, padding: 16, border: "1px solid #FBE9D8", flex: 1 }}>
              {[
                { from: "c", text: "We'd like to order now!", color: "#fff4e8", textColor: "#1A1A2E" },
                { from: "s", text: "Coming right up! What can I get you? 🙌", color: "#fb8500", textColor: "white" },
                { from: "c", text: "2x jollof rice and a Chapman please", color: "#fff4e8", textColor: "#1A1A2E" },
              ].map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.from === "s" ? "flex-end" : "flex-start", marginBottom: 8 }}>
                  <div style={{ padding: "8px 12px", borderRadius: 10, fontSize: 12, lineHeight: 1.5, maxWidth: "80%", background: m.color, color: m.textColor,
                    borderBottomLeftRadius: m.from === "c" ? 2 : 10, borderBottomRightRadius: m.from === "s" ? 2 : 10 }}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="feature-card" style={{ background: "#FFF9F2", borderRadius: 20, padding: "28px 28px", border: "1px solid #FBE9D8" }}>
            <div className="icon-pop" style={{ width: 40, height: 40, borderRadius: 10, background: "#FFE3C2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 16 }}>🍽️</div>
            <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.3px", marginBottom: 8 }}>Digital menu & ordering</div>
            <div style={{ fontSize: 13, color: "#6B6B8A", lineHeight: 1.7 }}>Upload your menu with photos and prices. Guests browse and place orders directly in chat — no separate app needed.</div>
          </div>

          <div className="feature-card" style={{ background: "#FFF9F2", borderRadius: 20, padding: "28px 28px", border: "1px solid #FBE9D8" }}>
            <div className="icon-pop" style={{ width: 40, height: 40, borderRadius: 10, background: "#FFE3C2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 16 }}>⬡</div>
            <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.3px", marginBottom: 8 }}>QR code per table</div>
            <div style={{ fontSize: 13, color: "#6B6B8A", lineHeight: 1.7 }}>Each table gets its own QR. You see the table number with every message — no guessing who needs what.</div>
          </div>
        </div>
      </section>

      {/* ── How it works ────────────────────────────────────── */}
      <style dangerouslySetInnerHTML={{ __html: `
        .how-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          position: relative;
        }
        .how-card {
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid #FBE9D8;
          background: white;
          box-shadow: 0 8px 24px rgba(251,133,0,0.06);
          height: 280px;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease, z-index 0s;
          z-index: 1;
        }
        .how-card-default {
          position: absolute; inset: 0;
          padding: 26px 22px;
          display: flex; flex-direction: column;
          background: white;
          transition: opacity 0.4s ease;
          z-index: 2;
        }
        .how-card-number-bg {
          position: absolute;
          right: -18px; bottom: -28px;
          width: 150px; height: auto;
          opacity: 0.9;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease;
          pointer-events: none;
        }
        .how-card-image-layer {
          position: absolute; inset: 0;
          display: flex; flex-direction: column; justify-content: flex-end;
          padding: 24px;
          opacity: 0;
          transform: scale(1.08);
          transition: opacity 0.5s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 1;
        }
        .how-card-image-layer img {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
          object-fit: cover;
          z-index: -2;
          transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .how-card-image-layer::before {
          content: "";
          position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(10,10,15,0) 25%, rgba(10,10,15,0.88) 100%);
          z-index: -1;
        }
        .how-card:hover {
          transform: scale(1.12);
          z-index: 5;
          box-shadow: 0 24px 48px rgba(251,133,0,0.25);
        }
        .how-card:hover .how-card-default {
          opacity: 0;
        }
        .how-card:hover .how-card-number-bg {
          opacity: 0;
          transform: translateY(20px);
        }
        .how-card:hover .how-card-image-layer {
          opacity: 1;
          transform: scale(1);
        }
        .how-card:hover .how-card-image-layer img {
          transform: scale(1.08);
        }
        @media (max-width: 900px) {
          /* Note: additional media queries added to top style block */
        }
      ` }} />
      <section className="how-section" style={{ background: "#FFF9F2", borderTop: "1px solid #FBE9D8", borderBottom: "1px solid #FBE9D8", padding: "90px 48px", position: "relative", overflow: "hidden" }}>
        {/* Decorative wave background */}
        <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }}
          viewBox="0 0 1400 600" preserveAspectRatio="none" fill="none">
          <path d="M-50 480 C 250 380, 480 580, 760 460 S 1180 320, 1450 460"
            stroke="#fff4e8" strokeWidth="2" fill="none" />
          <path d="M-50 60 C 280 160, 520 -20, 800 100 S 1160 220, 1450 40"
            stroke="#fff7ef" strokeWidth="1.5" fill="none" />
        </svg>

        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: "white", color: "#fb8500", fontSize: 11, fontWeight: 700,
              letterSpacing: "0.1em", padding: "6px 14px", borderRadius: 20,
              marginBottom: 16, border: "1px solid #ffe3c2",
              boxShadow: "0 4px 14px rgba(251,133,0,0.08)",
            }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="#fb8500"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              HOW IT WORKS
            </div>
            <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.8px" }}>Live in under 2 minutes</h2>
          </div>

          <div className="how-grid">
            {/* Connector line */}
            <div style={{
              position: "absolute", top: 38, left: "12.5%", right: "12.5%", height: 2,
              background: "repeating-linear-gradient(to right, #FFD9AD 0, #FFD9AD 8px, transparent 8px, transparent 16px)",
              zIndex: 0,
            }} />

            {[
              { n: "01", svg: "/numbers/01.svg", title: "Register", desc: "Create your restaurant account. Your first QR code is generated instantly.", img: "/how-it-works/01-register.jpg" },
              { n: "02", svg: "/numbers/02.svg", title: "Print & place", desc: "Download the QR and tape it on every table. Takes under 5 minutes.", img: "/how-it-works/02-print.jpg" },
              { n: "03", svg: "/numbers/03.svg", title: "Guest scans", desc: "They land on a clean chat page. No login, no app. Just type and send.", img: "/how-it-works/03-scan.jpg" },
              { n: "04", svg: "/numbers/04.svg", title: "You respond", desc: "Messages hit your dashboard in real time. Reply, take orders, close requests.", img: "/how-it-works/04-respond.jpg" },
            ].map((step) => (
              <div key={step.n} className="how-card">
                {/* Default state */}
                <div className="how-card-default">
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#fb8500", letterSpacing: "0.1em", marginBottom: 14 }}>STEP {step.n}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{step.title}</div>
                  <div style={{ fontSize: 13, color: "#6B6B8A", lineHeight: 1.65, maxWidth: "75%" }}>{step.desc}</div>
                  <Image className="how-card-number-bg" src={step.svg} alt="" width={160} height={160} />
                </div>

                {/* Hover / image state */}
                <div className="how-card-image-layer">
                  <Image src={step.img} alt={step.title} width={120} height={120} style={{ objectFit: "contain" }} />
                  <div style={{
                    fontSize: 11, fontWeight: 700, color: "#ffe3c2",
                    letterSpacing: "0.1em", marginBottom: 6,
                  }}>STEP {step.n}</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: "white", marginBottom: 6 }}>{step.title}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", lineHeight: 1.6 }}>{step.desc}</div>
                </div>
              </div>

            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="cta-section" style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 48px 100px" }}>
        <div className="cta-card" style={{
          background: "#0A0A0F", borderRadius: 24, padding: "80px 48px",
          textAlign: "center", position: "relative", overflow: "hidden",
          border: "1px solid rgba(251,133,0,0.25)",
        }}>
          {/* Glow orbs */}
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            width: 460, height: 460, borderRadius: "50%",
            background: "rgba(251,133,0,0.22)", filter: "blur(110px)",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", top: -60, right: -60,
            width: 220, height: 220, borderRadius: "50%",
            background: "rgba(167,139,250,0.18)", filter: "blur(80px)",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", bottom: -80, left: -40,
            width: 240, height: 240, borderRadius: "50%",
            background: "rgba(251,133,0,0.15)", filter: "blur(90px)",
            pointerEvents: "none",
          }} />

          {/* Grid pattern + line waves */}
          <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.5, pointerEvents: "none" }}
            viewBox="0 0 1100 360" preserveAspectRatio="none" fill="none">
            <defs>
              <pattern id="ctaGrid" width="44" height="44" patternUnits="userSpaceOnUse">
                <path d="M44 0H0V44" stroke="rgba(255,255,255,0.04)" fill="none" />
              </pattern>
            </defs>
            <rect width="1100" height="360" fill="url(#ctaGrid)" />
            <path d="M-50 280 C 200 180, 450 360, 700 240 S 1050 80, 1200 220"
              stroke="rgba(251,133,0,0.25)" strokeWidth="2" fill="none" />
            <path d="M-50 80 C 220 180, 480 -20, 760 100 S 1080 220, 1200 40"
              stroke="rgba(167,139,250,0.2)" strokeWidth="1.5" fill="none" />
          </svg>

          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "rgba(251,133,0,0.12)", color: "#ffe3c2",
            fontSize: 12, fontWeight: 600, padding: "5px 12px",
            borderRadius: 20, marginBottom: 22,
            border: "1px solid rgba(251,133,0,0.3)",
            position: "relative", zIndex: 1,
          }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#ffe3c2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            Get started today
          </div>

          <h2 style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-1.2px", color: "white", marginBottom: 16, position: "relative", zIndex: 1 }}>
            Ready to serve <span style={{ color: "#fb8500" }}>faster</span>?
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", marginBottom: 40, maxWidth: 420, margin: "0 auto 40px", lineHeight: 1.7, position: "relative", zIndex: 1 }}>
            Join restaurants already using Fastta to cut wait times, capture more orders, and keep guests happy.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", position: "relative", zIndex: 1, flexWrap: "wrap" }}>
            <Link href="/register" style={{
              fontSize: 15, fontWeight: 700, color: "white", textDecoration: "none",
              background: "#fb8500", padding: "15px 32px", borderRadius: 10,
              boxShadow: "0 8px 28px rgba(251,133,0,0.5)",
              display: "flex", alignItems: "center", gap: 7,
            }}>
              Create your restaurant account
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
            <Link href="/login" style={{
              fontSize: 15, fontWeight: 500, color: "rgba(255,255,255,0.7)", textDecoration: "none",
              background: "rgba(255,255,255,0.06)", padding: "15px 26px", borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.12)",
            }}>Sign in</Link>
          </div>

          {/* Trust row */}
          <div className="avatar-stack" style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            marginTop: 36, position: "relative", zIndex: 1,
          }}>
            <div style={{ display: "flex" }}>
              {["#FFB347","#fb8500","#60A5FA","#F472B6"].map((c, i) => (
                <div key={i} style={{
                  width: 24, height: 24, borderRadius: "50%", background: c,
                  border: "2px solid #0A0A0F", marginLeft: i > 0 ? -8 : 0,
                }} />
              ))}
            </div>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.45)" }}>
              Trusted by restaurant owners across Nigeria
            </span>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="footer-container" style={{
        borderTop: "1px solid #FBE9D8", padding: "24px 48px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        maxWidth: 1100, margin: "0 auto",
        fontSize: 12, color: "#A0A0BC",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 22, height: 22, background: "#fb8500", borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="10" height="10" fill="none" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <span style={{ fontWeight: 600, color: "#6B6B8A" }}>Fastta</span>
        </div>
        <span>© {new Date().getFullYear()} Fastta · Built for restaurants</span>
        <div style={{ display: "flex", gap: 20 }}>
          {["Privacy", "Terms", "Contact"].map((l) => (
            <span key={l} style={{ cursor: "pointer" }}>{l}</span>
          ))}
        </div>
      </footer>

    </main>
  );
}
