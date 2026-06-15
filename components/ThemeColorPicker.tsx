"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const PRESET_COLORS = [
  "#fb8500", // Fastta Orange
  "#1A1A2E", // Dark Navy
  "#0EA66B", // Green
  "#185FA5", // Blue
  "#D92D20", // Red
  "#9333EA", // Purple
];

export default function ThemeColorPicker({
  bizId,
  initialColor,
}: {
  bizId: string;
  initialColor: string;
}) {
  const [color, setColor] = useState(initialColor);
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  const handleColorChange = async (newColor: string) => {
    setColor(newColor);
    setSaving(true);
    await supabase.from("businesses").update({ theme_color: newColor }).eq("id", bizId);
    setSaving(false);
  };

  return (
    <div style={{ padding: "20px", background: "white", borderRadius: 16, border: "1px solid #EBEBF5", marginBottom: 24 }}>
      <h3 style={{ margin: "0 0 8px 0", fontSize: 16, color: "#1A1A2E" }}>Theme Color</h3>
      <p style={{ margin: "0 0 20px 0", fontSize: 13, color: "#6B6B8A" }}>
        Choose a primary color for your customer menu and chat interface.
      </p>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        {PRESET_COLORS.map((c) => (
          <button
            key={c}
            onClick={() => handleColorChange(c)}
            disabled={saving}
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: c,
              border: color === c ? "3px solid #1A1A2E" : "1px solid #EBEBF5",
              cursor: saving ? "wait" : "pointer",
              boxShadow: color === c ? "0 0 0 2px white inset" : "none",
              padding: 0,
            }}
            aria-label={`Select color ${c}`}
          />
        ))}

        <div style={{ width: 1, height: 24, background: "#EBEBF5", margin: "0 4px" }} />

        <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            onBlur={() => handleColorChange(color)}
            disabled={saving}
            style={{
              width: 36,
              height: 36,
              padding: 0,
              border: "none",
              borderRadius: "50%",
              cursor: saving ? "wait" : "pointer",
              background: "none",
              overflow: "hidden",
            }}
          />
          <span style={{ fontSize: 12, color: "#6B6B8A", marginLeft: 8, fontFamily: "monospace" }}>
            {color.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
}
