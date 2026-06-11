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
    <div style={{ minHeight: "100vh", background: "var(--color-page-bg)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ width: 420, background: "white", borderRadius: 20, padding: 36, boxShadow: "0 4px 32px rgba(123,97,255,0.10)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
          <div style={{ width: 36, height: 36, background: "var(--color-brand)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M4 4h16v12H4V4zm0 12l4 4h8l4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <span style={{ fontSize: 18, fontWeight: 700 }}>Fastta</span>
        </div>

        <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Register your business</div>
        <div style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 24 }}>Get set up in under 2 minutes</div>

        {error && (
          <div style={{ background: "#FFF0F0", border: "1px solid #FFC0C0", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#CC2222", marginBottom: 16 }}>
            {error}
          </div>
        )}

        {[
          { label: "Business name", value: bizName, set: setBizName, placeholder: "e.g. The Copper Pot" },
          { label: "First location", value: locationName, set: setLocationName, placeholder: "e.g. Main Floor" },
          { label: "Email address", value: email, set: setEmail, placeholder: "you@business.com", type: "email" },
          { label: "Password", value: password, set: setPassword, placeholder: "Min. 8 characters", type: "password" },
        ].map((field) => (
          <div key={field.label} style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, color: "var(--color-text-secondary)", display: "block", marginBottom: 5 }}>{field.label}</label>
            <input
              type={field.type ?? "text"}
              value={field.value}
              onChange={(e) => field.set(e.target.value)}
              placeholder={field.placeholder}
              style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid var(--color-border)", fontSize: 14, outline: "none", color: "var(--color-text-primary)" }}
            />
          </div>
        ))}

        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 12, color: "var(--color-text-secondary)", display: "block", marginBottom: 5 }}>Business type</label>
          <select
            value={bizType}
            onChange={(e) => setBizType(e.target.value)}
            style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid var(--color-border)", fontSize: 14, outline: "none", color: "var(--color-text-primary)", cursor: "pointer" }}
          >
            {BUSINESS_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>

        <button
          onClick={handleRegister}
          disabled={loading}
          style={{ width: "100%", padding: 13, borderRadius: 12, background: "var(--color-brand)", color: "white", border: "none", fontSize: 15, fontWeight: 700, cursor: "pointer", opacity: loading ? 0.7 : 1 }}
        >
          {loading ? "Creating account…" : "Create account & generate QR"}
        </button>

        <div style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: "var(--color-text-secondary)" }}>
          Already registered?{" "}
          <Link href="/login" style={{ color: "var(--color-brand)", fontWeight: 600, textDecoration: "none" }}>
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
