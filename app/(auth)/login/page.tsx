"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async () => {
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      {/* Left Column - Form */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#FFF9F2" }} className="auth-form-column">
        
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "auto" }}>
          <div style={{ width: 36, height: 36, background: "#fb8500", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M4 4h16v12H4V4zm0 12l4 4h8l4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <span style={{ fontSize: 20, fontWeight: 800, color: "#0A0A0F" }}>Fastta</span>
        </div>

        {/* Form Container */}
        <div style={{ maxWidth: 400, width: "100%", margin: "0 auto", marginTop: "40px", marginBottom: "auto" }}>
          <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8, color: "#111" }}>Welcome Back!</h1>
          <p style={{ fontSize: 14, color: "#666", marginBottom: 36 }}>Please enter log in details below</p>

          {error && (
            <div style={{ background: "#FFF0F0", border: "1px solid #FFC0C0", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#CC2222", marginBottom: 16 }}>
              {error}
            </div>
          )}

          <div style={{ marginBottom: 16 }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              style={{ width: "100%", padding: "16px 20px", borderRadius: 12, border: "1px solid #EAEAEA", fontSize: 14, outline: "none", background: "white", color: "#111" }}
            />
          </div>

          <div style={{ marginBottom: 12, position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              placeholder="Password"
              style={{ width: "100%", padding: "16px 20px", borderRadius: 12, border: "1px solid #EAEAEA", fontSize: 14, outline: "none", background: "white", color: "#111" }}
            />
            {/* Password toggle icon */}
            <div 
              onClick={() => setShowPassword(!showPassword)}
              style={{ position: "absolute", right: 20, top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: "#999" }}
            >
              {showPassword ? (
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              ) : (
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 24 }}>
            <span style={{ fontSize: 13, color: "#444", cursor: "pointer", fontWeight: 500 }}>Forget password?</span>
          </div>

          <button
            onClick={handleLogin}
            disabled={loading}
            style={{ width: "100%", padding: "16px", borderRadius: 12, background: "#fb8500", color: "white", border: "none", fontSize: 15, fontWeight: 600, cursor: "pointer", opacity: loading ? 0.7 : 1, transition: "background 0.2s" }}
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "24px 0" }}>
            <div style={{ height: 1, background: "#EAEAEA", flex: 1 }} />
            <span style={{ fontSize: 12, color: "#888" }}>or continue</span>
            <div style={{ height: 1, background: "#EAEAEA", flex: 1 }} />
          </div>

          {/* Google Button */}
          <button
            onClick={() => alert("Google login coming soon!")}
            style={{ width: "100%", padding: "15px", borderRadius: 12, background: "white", color: "#111", border: "1px solid #EAEAEA", fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path fill="#4285F4" d="M23.745 12.27c0-.827-.074-1.62-.213-2.385H12v4.512h6.586a5.617 5.617 0 01-2.433 3.684v3.064h3.945c2.308-2.124 3.647-5.253 3.647-8.875z"/><path fill="#34A853" d="M12 24c3.303 0 6.073-1.096 8.096-2.966l-3.945-3.064c-1.093.733-2.493 1.166-4.15 1.166-3.193 0-5.897-2.155-6.86-5.056H1.066v3.167A11.97 11.97 0 0012 24z"/><path fill="#FBBC05" d="M5.14 14.08a7.195 7.195 0 01-.383-2.08c0-.726.13-1.428.383-2.08V6.753H1.066a11.967 11.967 0 000 10.494l4.074-3.167z"/><path fill="#EA4335" d="M12 4.864c1.794 0 3.407.617 4.673 1.826l3.504-3.504C18.067 1.205 15.297 0 12 0 7.37 0 3.325 2.68 1.066 6.753l4.074 3.167c.963-2.901 3.667-5.056 6.86-5.056z"/></svg>
            Log in with Google
          </button>

          {/* Footer Link */}
          <div style={{ textAlign: "center", marginTop: 32, fontSize: 13, color: "#666" }}>
            Don&apos;t have an account?{" "}
            <Link href="/register" style={{ color: "#111", fontWeight: 700, textDecoration: "none" }}>
              Sign Up
            </Link>
          </div>
        </div>
      </div>

      {/* Right Column - Image */}
      <div style={{ flex: 0.8, background: "#FFF9F2", position: "relative" }} className="image-column">
        <style dangerouslySetInnerHTML={{ __html: `
          .auth-form-column { padding: 40px; }
          .image-column { display: none !important; }
          @media (min-width: 900px) {
            .image-column { display: flex !important; }
          }
          @media (max-width: 600px) {
            .auth-form-column { padding: 24px; }
          }
        `}} />
        <div style={{ position: "absolute", inset: 0, padding: 24, display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1, borderRadius: 24, overflow: "hidden", position: "relative" }}>
            {/* Background image */}
            <Image 
              src="/Login-image.jpg"
              alt="Restaurant management"
              fill
              priority
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
            
            {/* Text Overlay matching screenshot */}
            <div style={{ 
              position: "absolute", bottom: 0, left: 0, right: 0, 
              background: "linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0) 100%)",
              padding: "60px 40px 40px", textAlign: "center", color: "white" 
            }}>
              <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>Manage your Restaurant Anywhere</h2>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", maxWidth: 320, margin: "0 auto", lineHeight: 1.6 }}>
                You can manage your operations on the go with Fastta on the web.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
