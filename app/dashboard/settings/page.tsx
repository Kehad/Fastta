import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import LogoUploader from "@/components/LogoUploader";
import QueueToggle from "@/components/QueueToggle";
import OrderTypeToggle from "@/components/OrderTypeToggle";
import ThemeColorPicker from "@/components/ThemeColorPicker";
import PackagingFeeManager from "@/components/PackagingFeeManager";
import DeliveryAreaManager from "@/components/DeliveryAreaManager";
import SettingsTabs from "@/components/SettingsTabs";

export default async function SettingsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: business } = await supabase
    .from("businesses")
    .select("*")
    .eq("owner_id", user!.id)
    .single();

  const tabs = [
    {
      id: "order_management",
      label: "Order Management",
      content: (
        <div>
          <OrderTypeToggle 
            bizId={business?.id} 
            initialEatIn={business?.allow_eat_in ?? true} 
            initialTakeOut={business?.allow_take_out ?? true} 
            initialDelivery={business?.allow_delivery ?? false}
          />

          <div style={{ background: "white", border: "1px solid var(--color-border)", borderRadius: 16, padding: 24, marginBottom: 24 }}>
            <QueueToggle businessId={business?.id} initialValue={!!business?.enable_queue} />
          </div>

          <PackagingFeeManager bizId={business?.id} initialFee={business?.packaging_fee || 0} />
          
          <DeliveryAreaManager bizId={business?.id} />
        </div>
      )
    },
    {
      id: "brand_appearance",
      label: "Brand & Appearance",
      content: (
        <div>
          <ThemeColorPicker
            bizId={business?.id}
            initialColor={business?.theme_color || "#fb8500"}
          />

          <div style={{ background: "white", border: "1px solid var(--color-border)", borderRadius: 16, padding: 24, marginBottom: 16 }}>
            <LogoUploader businessId={business?.id} initialLogoUrl={business?.logo_url || null} />
          </div>
        </div>
      )
    },
    {
      id: "business_profile",
      label: "Business Profile",
      content: (
        <div>
          <div style={{ background: "white", border: "1px solid var(--color-border)", borderRadius: 16, padding: 24, marginBottom: 16 }}>
            {[
              { label: "Business name", value: business?.name },
              { label: "Business type", value: business?.type },
              { label: "Owner email", value: user?.email },
            ].map((row) => (
              <div key={row.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--color-border)" }}>
                <span style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>{row.label}</span>
                <span style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "team_management",
      label: "Team Management",
      content: (
        <div>
          <Link href="/dashboard/settings/team" style={{ textDecoration: "none" }}>
            <div style={{ background: "white", border: "1px solid var(--color-border)", borderRadius: 16, padding: 24, display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", transition: "border 0.2s" }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "var(--color-text-primary)", marginBottom: 4 }}>Waiters & Staff</div>
                <div style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>Manage your waiter invite code and view staff activity.</div>
              </div>
              <div style={{ color: "var(--color-brand)" }}>
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>
          </Link>

          {/* Coming Soon */}
          <div style={{ background: "white", border: "1px solid var(--color-border)", borderRadius: 16, padding: 24, marginTop: 32 }}>
            <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 12, color: "var(--color-text-primary)" }}>Coming in V2</div>
            {["Staff assignment", "Multiple agents", "Conversation status (Open / In Progress / Resolved)", "Email notifications"].map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", fontSize: 13, color: "var(--color-text-secondary)" }}>
                <span style={{ color: "var(--color-brand)" }}>◦</span> {item}
              </div>
            ))}
          </div>
        </div>
      )
    }
  ];

  return (
    <div style={{ padding: 32, maxWidth: 800, height: "calc(100vh - 64px)", overflowY: "auto", paddingBottom: 64 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: "var(--color-text-primary)" }}>Settings</h1>
      
      <SettingsTabs tabs={tabs} />
    </div>
  );
}
