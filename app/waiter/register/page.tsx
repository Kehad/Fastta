"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function WaiterRegisterPage() {
  const [name, setName] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleRegister = async () => {
    if (!name || !email || !password || !inviteCode) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setError("");

    // Verify invite code first
    const { data: branch, error: branchError } = await supabase
      .from("locations")
      .select("id, business_id")
      .eq("staff_invite_code", inviteCode)
      .single();

    if (branchError || !branch) {
      setError("Invalid or expired invite code.");
      setLoading(false);
      return;
    }

    // 1. Create auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({ email, password });
    if (authError || !authData.user) {
      setError(authError?.message ?? "Sign up failed.");
      setLoading(false);
      return;
    }

    const userId = authData.user.id;

    // 2. Insert into staff table
    const { error: staffError } = await supabase.from("staff").insert({
      id: userId,
      business_id: branch.business_id,
      branch_id: branch.id,
      name: name,
      role: "staff"
    });

    if (staffError) {
      // If insertion fails, the user is still created in auth, but they won't be staff.
      setError(staffError.message || "Could not complete staff registration.");
      setLoading(false);
      return;
    }

    router.push("/waiter/dashboard");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      
      {/* Left Column - Image */}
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
            <Image 
              src="/Signup-image.jpg"
              alt="Join Fastta as a Waiter"
              fill
              priority
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
            <div style={{ 
              position: "absolute", bottom: 0, left: 0, right: 0, 
              background: "linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0) 100%)",
              padding: "60px 40px 40px", textAlign: "center", color: "white" 
            }}>
              <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>Join the Team</h2>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", maxWidth: 320, margin: "0 auto", lineHeight: 1.6 }}>
                Receive and manage orders easily from your staff portal.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column - Form */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#FFF9F2" }} className="auth-form-column">
        
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "auto" }}>
          <div style={{ width: 36, height: 36, background: "#fb8500", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M4 4h16v12H4V4zm0 12l4 4h8l4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <span style={{ fontSize: 20, fontWeight: 800, color: "#0A0A0F" }}>Fastta Waiter Portal</span>
        </div>

        <div style={{ maxWidth: 400, width: "100%", margin: "0 auto", marginTop: "20px", marginBottom: "auto" }}>
          <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8, color: "#111" }}>Join Team</h1>
          <p style={{ fontSize: 14, color: "#666", marginBottom: 32 }}>Enter your details and the invite code from your manager.</p>

          {error && (
            <div style={{ background: "#FFF0F0", border: "1px solid #FFC0C0", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#CC2222", marginBottom: 16 }}>
              {error}
            </div>
          )}

          <div style={{ marginBottom: 12 }}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              style={{ width: "100%", padding: "16px 20px", borderRadius: 12, border: "1px solid #EAEAEA", fontSize: 14, outline: "none", background: "white", color: "#111" }}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <input
              type="text"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              placeholder="Invite Code"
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
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleRegister()}
              placeholder="Password (Min. 8 characters)"
              style={{ width: "100%", padding: "16px 20px", borderRadius: 12, border: "1px solid #EAEAEA", fontSize: 14, outline: "none", background: "white", color: "#111" }}
            />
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

          <button
            onClick={handleRegister}
            disabled={loading}
            style={{ width: "100%", padding: "16px", borderRadius: 12, background: "#fb8500", color: "white", border: "none", fontSize: 15, fontWeight: 600, cursor: "pointer", opacity: loading ? 0.7 : 1, transition: "background 0.2s" }}
          >
            {loading ? "Creating account…" : "Create account"}
          </button>

          <div style={{ textAlign: "center", marginTop: 32, fontSize: 13, color: "#666" }}>
            Already registered?{" "}
            <Link href="/waiter/login" style={{ color: "#111", fontWeight: 700, textDecoration: "none" }}>
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
