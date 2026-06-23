"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

interface Props {
  businessId: string;
  initialLogoUrl: string | null;
}

export default function LogoUploader({ businessId, initialLogoUrl }: Props) {
  const [logoUrl, setLogoUrl] = useState<string | null>(initialLogoUrl);
  const [uploading, setUploading] = useState(false);
  const supabase = createClient();

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const ext = file.name.split('.').pop();
    const fileName = `${businessId}/${Date.now()}.${ext}`;

    // Upload to storage
    const { error: uploadError } = await supabase.storage
      .from("business-logos")
      .upload(fileName, file);

    if (uploadError) {
      console.error("Error uploading logo:", uploadError);
      alert("Failed to upload logo. Make sure you've applied the database migration.");
      setUploading(false);
      return;
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from("business-logos")
      .getPublicUrl(fileName);

    // Update business record
    const { error: updateError } = await supabase
      .from("businesses")
      .update({ logo_url: publicUrl })
      .eq("id", businessId);

    if (updateError) {
      console.error("Error updating business:", updateError);
    } else {
      setLogoUrl(publicUrl);
    }

    setUploading(false);
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "16px 0", borderBottom: "1px solid var(--color-border)" }}>
      {logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img 
          src={logoUrl} 
          alt="Business Logo" 
          style={{ width: 64, height: 64, borderRadius: "50%", objectFit: "cover", border: "1px solid var(--color-border)" }} 
        />
      ) : (
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#F0F0F0", display: "flex", alignItems: "center", justifyContent: "center", border: "1px dashed #CCC", color: "#888", fontSize: 12, textAlign: "center", padding: 4 }}>
          No Logo
        </div>
      )}
      
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, color: "var(--color-text-primary)" }}>Business Logo</div>
        <label style={{ 
          display: "inline-block", 
          padding: "8px 16px", 
          borderRadius: 8, 
          background: "var(--color-brand)", 
          color: "white", 
          fontSize: 13, 
          fontWeight: 600, 
          cursor: uploading ? "not-allowed" : "pointer",
          opacity: uploading ? 0.7 : 1
        }}>
          {uploading ? "Uploading..." : "Upload Logo"}
          <input 
            type="file" 
            accept="image/*" 
            style={{ display: "none" }} 
            onChange={handleUpload}
            disabled={uploading}
          />
        </label>
        <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginTop: 8 }}>
          Recommended: 400x400px (1:1 aspect ratio). Max 2MB.
        </div>
      </div>
    </div>
  );
}
