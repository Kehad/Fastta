"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { slugify } from "@/lib/qr";
import Link from "next/link";

const BUSINESS_TYPES = ["Restaurant / Café", "Pharmacy", "Bank / Finance", "Retail", "Hotel", "Other"];

export default function RegisterPage() {
  const [bizName, setBizName] = useState("");
  const [bizType, setBizType] = useState(BUSINESS_TYPES[0]);
  const [locationName, setLocationName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleRegister = async () => {
    if (!bizName || !email || !password || !locationName) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setError("");

    // 1. Create auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({ email, password });
    if (authError || !authData.user) {
      setError(authError?.message ?? "Sign up failed.");
      setLoading(false);
      return;
    }

    if (!authData.session) {
      setError("Please disable 'Confirm email' in Supabase Auth settings to enable seamless registration, or check your email.");
      setLoading(false);
      return;
    }

    const userId = authData.user.id;

    // 2. Create business
    const bizSlug = slugify(`${bizName}-${Date.now()}`);
    const { data: biz, error: bizError } = await supabase
      .from("businesses")
      .insert({ name: bizName, slug: bizSlug, type: bizType, owner_id: userId })
      .select()
      .single();

    if (bizError || !biz) {
      setError(bizError?.message || "Could not create business.");
      setLoading(false);
      return;
    }

    // 3. Create first location
    const locSlug = slugify(`${bizName}-${locationName}-${Date.now()}`);
    const { error: locError } = await supabase.from("locations").insert({
      business_id: biz.id,
      name: locationName,
      slug: locSlug,
    });

    if (locError) {
      setError(locError.message || "Could not create location.");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      
      {/* Left Column - Image (Mirrored from Login) */}
      <div style={{ flex: 1, display: "none", '@media (min-width: 900px)': { display: "flex" }, background: "#111", position: "relative" }} className="image-column">
        <style dangerouslySetInnerHTML={{ __html: `
          @media (min-width: 900px) {
            .image-column { display: flex !important; }
          }
        `}} />
        <div style={{ position: "absolute", inset: 0, padding: 24, display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1, borderRadius: 24, overflow: "hidden", position: "relative" }}>
            {/* Background image */}
            <div style={{ 
              position: "absolute", inset: 0, 
              backgroundImage: "url('/Signup-image.jpg')", 
              backgroundSize: "cover", 
              backgroundPosition: "center" 
            }} />
            
            {/* Text Overlay */}
            <div style={{ 
              position: "absolute", bottom: 0, left: 0, right: 0, 
              background: "linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0) 100%)",
              padding: "60px 40px 40px", textAlign: "center", color: "white" 
            }}>
              <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>Join Fastta Today</h2>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", maxWidth: 320, margin: "0 auto", lineHeight: 1.6 }}>
                Set up your digital menu and QR codes in under 2 minutes. No app required for guests.
              </p>
              
              {/* Pagination dots */}
              <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 32 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ADE80" }} />
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,0.3)" }} />
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,0.3)" }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column - Form */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#F8F9FB", padding: "40px" }}>
        
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "auto" }}>
          <div style={{ width: 36, height: 36, background: "#111", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M4 4h16v12H4V4zm0 12l4 4h8l4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <span style={{ fontSize: 20, fontWeight: 800, color: "#111" }}>Fastta</span>
        </div>

        {/* Form Container */}
        <div style={{ maxWidth: 400, width: "100%", margin: "0 auto", marginTop: "20px", marginBottom: "auto" }}>
          <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8, color: "#111" }}>Create Account</h1>
          <p style={{ fontSize: 14, color: "#666", marginBottom: 32 }}>Register your business to get started</p>

          {error && (
            <div style={{ background: "#FFF0F0", border: "1px solid #FFC0C0", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#CC2222", marginBottom: 16 }}>
              {error}
            </div>
          )}

          <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <input
                type="text"
                value={bizName}
                onChange={(e) => setBizName(e.target.value)}
                placeholder="Business Name"
                style={{ width: "100%", padding: "16px 20px", borderRadius: 12, border: "1px solid #EAEAEA", fontSize: 14, outline: "none", background: "white", color: "#111" }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <select
                value={bizType}
                onChange={(e) => setBizType(e.target.value)}
                style={{ width: "100%", padding: "15px 20px", borderRadius: 12, border: "1px solid #EAEAEA", fontSize: 14, outline: "none", background: "white", color: "#111", cursor: "pointer", height: "100%" }}
              >
                {BUSINESS_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <input
              type="text"
              value={locationName}
              onChange={(e) => setLocationName(e.target.value)}
              placeholder="First Location (e.g. Main Floor)"
              style={{ width: "100%", padding: "16px 20px", borderRadius: 12, border: "1px solid #EAEAEA", fontSize: 14, outline: "none", background: "white", color: "#111" }}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              style={{ width: "100%", padding: "16px 20px", borderRadius: 12, border: "1px solid #EAEAEA", fontSize: 14, outline: "none", background: "white", color: "#111" }}
            />
          </div>

          <div style={{ marginBottom: 24, position: "relative" }}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleRegister()}
              placeholder="Password (Min. 8 characters)"
              style={{ width: "100%", padding: "16px 20px", borderRadius: 12, border: "1px solid #EAEAEA", fontSize: 14, outline: "none", background: "white", color: "#111" }}
            />
            {/* Password toggle icon placeholder */}
            <div style={{ position: "absolute", right: 20, top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: "#999" }}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            </div>
          </div>

          <button
            onClick={handleRegister}
            disabled={loading}
            style={{ width: "100%", padding: "16px", borderRadius: 12, background: "#111", color: "white", border: "none", fontSize: 15, fontWeight: 600, cursor: "pointer", opacity: loading ? 0.7 : 1, transition: "background 0.2s" }}
          >
            {loading ? "Creating account…" : "Create account & generate QR"}
          </button>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "24px 0" }}>
            <div style={{ height: 1, background: "#EAEAEA", flex: 1 }} />
            <span style={{ fontSize: 12, color: "#888" }}>or continue</span>
            <div style={{ height: 1, background: "#EAEAEA", flex: 1 }} />
          </div>

          {/* Google Button */}
          <button
            onClick={() => alert("Google signup coming soon!")}
            style={{ width: "100%", padding: "15px", borderRadius: 12, background: "white", color: "#111", border: "1px solid #EAEAEA", fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path fill="#4285F4" d="M23.745 12.27c0-.827-.074-1.62-.213-2.385H12v4.512h6.586a5.617 5.617 0 01-2.433 3.684v3.064h3.945c2.308-2.124 3.647-5.253 3.647-8.875z"/><path fill="#34A853" d="M12 24c3.303 0 6.073-1.096 8.096-2.966l-3.945-3.064c-1.093.733-2.493 1.166-4.15 1.166-3.193 0-5.897-2.155-6.86-5.056H1.066v3.167A11.97 11.97 0 0012 24z"/><path fill="#FBBC05" d="M5.14 14.08a7.195 7.195 0 01-.383-2.08c0-.726.13-1.428.383-2.08V6.753H1.066a11.967 11.967 0 000 10.494l4.074-3.167z"/><path fill="#EA4335" d="M12 4.864c1.794 0 3.407.617 4.673 1.826l3.504-3.504C18.067 1.205 15.297 0 12 0 7.37 0 3.325 2.68 1.066 6.753l4.074 3.167c.963-2.901 3.667-5.056 6.86-5.056z"/></svg>
            Sign up with Google
          </button>

          {/* Footer Link */}
          <div style={{ textAlign: "center", marginTop: 32, fontSize: 13, color: "#666" }}>
            Already registered?{" "}
            <Link href="/login" style={{ color: "#111", fontWeight: 700, textDecoration: "none" }}>
              Sign in
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
