import Link from "next/link";

export default function LandingPage() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#F7F6FF",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      color: "#1A1A2E",
    }}>

      {/* Nav */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 48px", maxWidth: 1100, margin: "0 auto",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 34, height: 34, background: "#7B61FF", borderRadius: 9,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="17" height="17" fill="none" viewBox="0 0 24 24">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.3px" }}>Fastta</span>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Link href="/login" style={{
            fontSize: 14, color: "#6B6B8A", textDecoration: "none", padding: "8px 16px",
          }}>Sign in</Link>
          <Link href="/register" style={{
            fontSize: 14, fontWeight: 600, color: "white", textDecoration: "none",
            background: "#7B61FF", padding: "9px 20px", borderRadius: 10,
          }}>Get started free</Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        maxWidth: 780, margin: "0 auto", padding: "80px 48px 60px",
        textAlign: "center",
      }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 7,
          background: "#EEEDFE", color: "#7B61FF", fontSize: 12, fontWeight: 600,
          padding: "6px 14px", borderRadius: 20, marginBottom: 28,
          letterSpacing: "0.02em",
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#7B61FF", display: "inline-block" }} />
          No app download required
        </div>

        <h1 style={{
          fontSize: "clamp(36px, 6vw, 60px)", fontWeight: 800,
          lineHeight: 1.12, letterSpacing: "-1.5px", marginBottom: 22,
          color: "#0F0E1A",
        }}>
          Your customers message you.<br />
          <span style={{ color: "#7B61FF" }}>Instantly.</span>
        </h1>

        <p style={{
          fontSize: 18, color: "#6B6B8A", lineHeight: 1.7,
          maxWidth: 520, margin: "0 auto 40px",
        }}>
          Place a QR code on any table, counter, or shelf.
          Customers scan and chat with your team in real time —
          no app, no account, no friction.
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/register" style={{
            fontSize: 15, fontWeight: 700, color: "white", textDecoration: "none",
            background: "#7B61FF", padding: "14px 32px", borderRadius: 12,
            boxShadow: "0 4px 20px rgba(123,97,255,0.35)",
          }}>Start for free →</Link>
          <Link href="/login" style={{
            fontSize: 15, fontWeight: 600, color: "#7B61FF", textDecoration: "none",
            background: "white", padding: "14px 28px", borderRadius: 12,
            border: "1.5px solid #E8E8F0",
          }}>See dashboard</Link>
        </div>
      </section>

      {/* How it works */}
      <section style={{
        maxWidth: 1000, margin: "0 auto", padding: "40px 48px 80px",
      }}>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 20,
        }}>
          {[
            { step: "01", icon: "⬡", title: "Generate QR", desc: "One QR code per table, counter, or location. Auto-generated when you register." },
            { step: "02", icon: "📱", title: "Customer scans", desc: "They land on a simple chat page. No login, no app, no friction at all." },
            { step: "03", icon: "💬", title: "Chat in real time", desc: "Messages appear in your dashboard instantly. Reply from any device." },
            { step: "04", icon: "🍽️", title: "Take orders", desc: "Restaurants can upload menus. Customers browse and place orders directly in chat." },
          ].map((item) => (
            <div key={item.step} style={{
              background: "white", borderRadius: 16, padding: "24px 22px",
              border: "1px solid #EBEBF5",
            }}>
              <div style={{
                fontSize: 10, fontWeight: 700, color: "#7B61FF",
                letterSpacing: "0.08em", marginBottom: 14,
              }}>{item.step}</div>
              <div style={{ fontSize: 24, marginBottom: 10 }}>{item.icon}</div>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{item.title}</div>
              <div style={{ fontSize: 13, color: "#6B6B8A", lineHeight: 1.6 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof strip */}
      <section style={{
        background: "white", borderTop: "1px solid #EBEBF5", borderBottom: "1px solid #EBEBF5",
        padding: "28px 48px", textAlign: "center",
      }}>
        <p style={{ fontSize: 13, color: "#A0A0BC", letterSpacing: "0.05em", fontWeight: 500 }}>
          BUILT FOR RESTAURANTS · PHARMACIES · BANKS · RETAIL · HOTELS
        </p>
      </section>

      {/* CTA */}
      <section style={{
        maxWidth: 600, margin: "0 auto", padding: "80px 48px",
        textAlign: "center",
      }}>
        <h2 style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.8px", marginBottom: 14 }}>
          Ready to go live?
        </h2>
        <p style={{ fontSize: 16, color: "#6B6B8A", marginBottom: 32, lineHeight: 1.6 }}>
          Register your business, print your first QR code, and start receiving messages today.
        </p>
        <Link href="/register" style={{
          fontSize: 15, fontWeight: 700, color: "white", textDecoration: "none",
          background: "#7B61FF", padding: "15px 36px", borderRadius: 12,
          boxShadow: "0 4px 20px rgba(123,97,255,0.3)",
        }}>Create your account →</Link>
      </section>

      {/* Footer */}
      <footer style={{
        textAlign: "center", padding: "24px 48px",
        borderTop: "1px solid #EBEBF5",
        fontSize: 12, color: "#A0A0BC",
      }}>
        © {new Date().getFullYear()} Fastta. All rights reserved.
      </footer>

    </main>
  );
}
