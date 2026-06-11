"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

interface MenuItem {
  id: string;
  business_id: string;
  location_slug: string | null;
  name: string;
  description: string | null;
  price: number;
  category: string | null;
  image_url: string | null;
  available: boolean;
}

interface Props {
  businessId: string;
  businessType: string;
  locations: { id: string; name: string; slug: string }[];
  initialItems: MenuItem[];
}

const CATEGORIES = ["Starters", "Main Course", "Sides", "Drinks", "Desserts", "Specials", "Other"];

export default function MenuManager({ businessId, businessType, locations, initialItems }: Props) {
  const [items, setItems] = useState<MenuItem[]>(initialItems);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "", description: "", price: "", category: "Main Course",
    location_slug: locations[0]?.slug ?? "", image_url: "",
  });
  const supabase = createClient();

  const grouped = CATEGORIES.reduce((acc, cat) => {
    const catItems = items.filter((i) => (i.category ?? "Other") === cat);
    if (catItems.length > 0) acc[cat] = catItems;
    return acc;
  }, {} as Record<string, MenuItem[]>);

  const saveItem = async () => {
    if (!form.name || !form.price) return;
    setSaving(true);
    const { data, error } = await supabase
      .from("menu_items")
      .insert({
        business_id: businessId,
        location_slug: form.location_slug || null,
        name: form.name,
        description: form.description || null,
        price: parseFloat(form.price),
        category: form.category,
        image_url: form.image_url || null,
        available: true,
      })
      .select()
      .single();

    if (!error && data) {
      setItems((prev) => [...prev, data]);
      setForm({ name: "", description: "", price: "", category: "Main Course", location_slug: locations[0]?.slug ?? "", image_url: "" });
      setShowForm(false);
    }
    setSaving(false);
  };

  const toggleAvailable = async (item: MenuItem) => {
    await supabase.from("menu_items").update({ available: !item.available }).eq("id", item.id);
    setItems((prev) => prev.map((i) => i.id === item.id ? { ...i, available: !i.available } : i));
  };

  const deleteItem = async (id: string) => {
    await supabase.from("menu_items").delete().eq("id", id);
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const brand = "#7B61FF";
  const brandLight = "#F3F0FF";

  return (
    <div style={{ padding: 32, overflowY: "auto", height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 800, color: "var(--color-text-primary)", letterSpacing: "-0.3px" }}>Menu</h1>
          <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginTop: 3 }}>
            Customers can view and order from their chat screen.
          </p>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={{
          padding: "9px 18px", borderRadius: 10, background: brand, color: "white",
          border: "none", fontSize: 13, fontWeight: 700, cursor: "pointer",
        }}>
          {showForm ? "Cancel" : "+ Add item"}
        </button>
      </div>

      {/* Add item form */}
      {showForm && (
        <div style={{
          background: "white", border: "1px solid var(--color-border)", borderRadius: 14,
          padding: 22, marginBottom: 24,
        }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>New menu item</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[
              { label: "Item name *", key: "name", placeholder: "e.g. Jollof Rice" },
              { label: "Price (₦) *", key: "price", placeholder: "e.g. 3500", type: "number" },
              { label: "Image URL (optional)", key: "image_url", placeholder: "https://..." },
            ].map((f) => (
              <div key={f.key}>
                <label style={{ fontSize: 11, color: "var(--color-text-secondary)", display: "block", marginBottom: 5 }}>{f.label}</label>
                <input
                  type={f.type ?? "text"}
                  value={(form as any)[f.key]}
                  onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                  style={{ width: "100%", padding: "9px 12px", borderRadius: 9, border: "1px solid var(--color-border)", fontSize: 13, outline: "none", boxSizing: "border-box" }}
                />
              </div>
            ))}
            <div>
              <label style={{ fontSize: 11, color: "var(--color-text-secondary)", display: "block", marginBottom: 5 }}>Category</label>
              <select value={form.category} onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                style={{ width: "100%", padding: "9px 12px", borderRadius: 9, border: "1px solid var(--color-border)", fontSize: 13, outline: "none", cursor: "pointer", boxSizing: "border-box" }}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            {locations.length > 1 && (
              <div>
                <label style={{ fontSize: 11, color: "var(--color-text-secondary)", display: "block", marginBottom: 5 }}>Location</label>
                <select value={form.location_slug} onChange={(e) => setForm((prev) => ({ ...prev, location_slug: e.target.value }))}
                  style={{ width: "100%", padding: "9px 12px", borderRadius: 9, border: "1px solid var(--color-border)", fontSize: 13, outline: "none", cursor: "pointer", boxSizing: "border-box" }}>
                  {locations.map((l) => <option key={l.slug} value={l.slug}>{l.name}</option>)}
                </select>
              </div>
            )}
          </div>
          <div style={{ marginTop: 14 }}>
            <label style={{ fontSize: 11, color: "var(--color-text-secondary)", display: "block", marginBottom: 5 }}>Description (optional)</label>
            <textarea value={form.description} onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Short description of the dish"
              rows={2}
              style={{ width: "100%", padding: "9px 12px", borderRadius: 9, border: "1px solid var(--color-border)", fontSize: 13, outline: "none", resize: "none", fontFamily: "inherit", boxSizing: "border-box" }} />
          </div>
          <button onClick={saveItem} disabled={saving || !form.name || !form.price} style={{
            marginTop: 16, padding: "10px 24px", borderRadius: 10, background: brand,
            color: "white", border: "none", fontSize: 13, fontWeight: 700, cursor: "pointer",
            opacity: saving || !form.name || !form.price ? 0.6 : 1,
          }}>
            {saving ? "Saving…" : "Save item"}
          </button>
        </div>
      )}

      {/* Menu items by category */}
      {items.length === 0 ? (
        <div style={{ textAlign: "center", padding: "48px 24px", background: "white", borderRadius: 14, border: "1px solid var(--color-border)" }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>🍽️</div>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>No menu items yet</div>
          <div style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>Add items so customers can browse and order from their chat screen.</div>
        </div>
      ) : (
        Object.entries(grouped).map(([cat, catItems]) => (
          <div key={cat} style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--color-text-tertiary)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>{cat}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 }}>
              {catItems.map((item) => (
                <div key={item.id} style={{
                  background: "white", border: "1px solid var(--color-border)", borderRadius: 12,
                  overflow: "hidden", opacity: item.available ? 1 : 0.55,
                }}>
                  {item.image_url && (
                    <img src={item.image_url} alt={item.name} style={{ width: "100%", height: 120, objectFit: "cover" }} />
                  )}
                  <div style={{ padding: "12px 14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ fontSize: 14, fontWeight: 700 }}>{item.name}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: brand, flexShrink: 0, marginLeft: 8 }}>₦{item.price.toLocaleString()}</div>
                    </div>
                    {item.description && (
                      <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginTop: 4, lineHeight: 1.4 }}>{item.description}</div>
                    )}
                    <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                      <button onClick={() => toggleAvailable(item)} style={{
                        flex: 1, padding: "6px 0", borderRadius: 8, border: "1px solid var(--color-border)",
                        background: item.available ? brandLight : "white",
                        color: item.available ? brand : "var(--color-text-secondary)",
                        fontSize: 11, fontWeight: 600, cursor: "pointer",
                      }}>
                        {item.available ? "✓ Available" : "Unavailable"}
                      </button>
                      <button onClick={() => deleteItem(item.id)} style={{
                        padding: "6px 12px", borderRadius: 8, border: "1px solid #FFCCCC",
                        background: "#FFF5F5", color: "#CC2222", fontSize: 11, fontWeight: 600, cursor: "pointer",
                      }}>Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
