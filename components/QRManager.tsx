"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { generateQRDataUrl, slugify, locationUrl } from "@/lib/qr";

import Image from "next/image";

interface Location {
  id: string;
  name: string;
  slug: string;
  qr_url: string | null;
}

interface Props {
  businessId: string | undefined;
  initialLocations: Location[];
}

export default function QRManager({ businessId, initialLocations }: Props) {
  const [locations, setLocations] = useState<Location[]>(initialLocations);
  const [qrImages, setQrImages] = useState<Record<string, string>>({});
  const [newName, setNewName] = useState("");
  const [adding, setAdding] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    locations.forEach(async (loc) => {
      if (!qrImages[loc.id]) {
        const dataUrl = await generateQRDataUrl(loc.slug);
        setQrImages((prev) => ({ ...prev, [loc.id]: dataUrl }));
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locations]);

  const addLocation = async () => {
    if (!newName.trim() || !businessId) return;
    setAdding(true);
    const slug = slugify(`${newName}-${Date.now()}`);
    const { data, error } = await supabase
      .from("locations")
      .insert({ business_id: businessId, name: newName.trim(), slug })
      .select()
      .single();
    if (!error && data) {
      setLocations((prev) => [...prev, data]);
    }
    setNewName("");
    setAdding(false);
  };

  const downloadQR = (locationName: string, dataUrl: string) => {
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `qr-${slugify(locationName)}.png`;
    a.click();
  };

  const copyLink = (slug: string) => {
    navigator.clipboard.writeText(locationUrl(slug));
  };

  return (
    <div style={{ padding: 32, overflowY: "auto", height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "var(--color-text-primary)" }}>
          QR Codes
        </h1>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addLocation()}
            placeholder="New location name…"
            style={{
              padding: "8px 14px",
              borderRadius: 10,
              border: "1px solid var(--color-border)",
              fontSize: 13,
              outline: "none",
              color: "var(--color-text-primary)",
              width: 200,
            }}
          />
          <button
            onClick={addLocation}
            disabled={adding || !newName.trim()}
            style={{
              padding: "8px 18px",
              borderRadius: 10,
              background: "var(--color-brand)",
              color: "white",
              border: "none",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              opacity: adding || !newName.trim() ? 0.5 : 1,
            }}
          >
            {adding ? "Adding…" : "+ Add"}
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
        {locations.map((loc) => (
          <div
            key={loc.id}
            style={{
              background: "white",
              border: "1px solid var(--color-border)",
              borderRadius: 16,
              overflow: "hidden",
            }}
          >
            {/* QR image */}
            <div
              style={{
                background: "var(--color-brand-light)",
                padding: 24,
                display: "flex",
                justifyContent: "center",
              }}
            >
              {qrImages[loc.id] ? (
                <Image
                  src={qrImages[loc.id]}
                  alt={`QR code for ${loc.name}`}
                  width={140}
                  height={140}
                  style={{ width: 140, height: 140, borderRadius: 8 }}
                />
              ) : (
                <div
                  style={{
                    width: 140,
                    height: 140,
                    borderRadius: 8,
                    background: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--color-text-tertiary)",
                    fontSize: 12,
                  }}
                >
                  Generating…
                </div>
              )}
            </div>

            {/* Info */}
            <div style={{ padding: "16px 20px" }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "var(--color-text-primary)" }}>
                {loc.name}
              </div>
              <div
                style={{
                  fontSize: 11,
                  fontFamily: "monospace",
                  color: "var(--color-text-secondary)",
                  marginTop: 4,
                  wordBreak: "break-all",
                }}
              >
                {locationUrl(loc.slug)}
              </div>

              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <button
                  onClick={() => qrImages[loc.id] && downloadQR(loc.name, qrImages[loc.id])}
                  style={{
                    flex: 1,
                    padding: "8px 0",
                    borderRadius: 8,
                    background: "var(--color-brand)",
                    color: "white",
                    border: "none",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Download
                </button>
                <button
                  onClick={() => copyLink(loc.slug)}
                  style={{
                    flex: 1,
                    padding: "8px 0",
                    borderRadius: 8,
                    background: "var(--color-brand-light)",
                    color: "var(--color-brand)",
                    border: "1px solid var(--color-brand)",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Copy link
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
