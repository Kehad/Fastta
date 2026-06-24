import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function OrgDashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Get the organization
  let orgId = null;
  const { data: ownedOrg } = await supabase
    .from("businesses")
    .select("*")
    .eq("owner_id", user!.id)
    .maybeSingle();

  if (ownedOrg) {
    orgId = ownedOrg.id;
  } else {
    const { data: staffData } = await supabase
      .from("staff")
      .select("business_id")
      .eq("id", user!.id)
      .single();
    orgId = staffData?.business_id;
  }

  const [
    { count: branchesCount },
    { count: staffCount },
    { data: branches }
  ] = await Promise.all([
    supabase
      .from("locations")
      .select("*", { count: "exact", head: true })
      .eq("business_id", orgId),
    supabase
      .from("staff")
      .select("*", { count: "exact", head: true })
      .eq("business_id", orgId),
    supabase
      .from("locations")
      .select("*")
      .eq("business_id", orgId)
      .order("created_at", { ascending: false })
      .limit(5)
  ]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const displayName = ownedOrg?.name ?? "Organization Admin";

  return (
    <div className="dashboard-scroll-container" style={{ padding: 32, overflowY: "auto", height: "100%" }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "var(--color-text-primary)", letterSpacing: "-0.4px" }}>
          {greeting}, {displayName} 👋
        </h1>
        <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginTop: 4 }}>
          Here&apos;s an overview of your organization across all branches.
        </p>
      </div>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, marginBottom: 28 }}>
        {[
          { label: "Active Branches", value: branchesCount ?? 0, color: "#185FA5", bg: "#E6F1FB", icon: "📍" },
          { label: "Total Staff", value: staffCount ?? 0, color: "#0EA66B", bg: "#E6F9F2", icon: "👥" },
          { label: "Total Revenue", value: "N/A", color: "#854F0B", bg: "#FAEEDA", icon: "💰" },
          { label: "Billing Status", value: ownedOrg?.billing_status ?? "Active", color: "#993556", bg: "#FBEAF0", icon: "💳" },
        ].map((stat) => (
          <div key={stat.label} style={{
            background: "white", borderRadius: 14, padding: "18px 18px",
            border: "1px solid var(--color-border)",
          }}>
            <div style={{ fontSize: 22, marginBottom: 8 }}>{stat.icon}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: stat.color, letterSpacing: "-0.5px" }}>
              {stat.value}
            </div>
            <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginTop: 4 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 28 }}>
        <div style={{ background: "white", borderRadius: 14, border: "1px solid var(--color-border)", overflow: "hidden" }}>
          <div style={{ padding: "16px 18px", borderBottom: "1px solid var(--color-border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>Recent Branches</div>
            <Link href="/dashboard/org/branches" style={{ fontSize: 12, color: "var(--color-brand)", textDecoration: "none", fontWeight: 500 }}>View all →</Link>
          </div>
          {(!branches || branches.length === 0) ? (
            <div style={{ padding: 24, textAlign: "center", fontSize: 13, color: "var(--color-text-tertiary)" }}>
              No branches yet. Create your first location to get started.
            </div>
          ) : (
            branches.map((b: any) => (
              <div key={b.id} style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "11px 18px", borderBottom: "1px solid var(--color-border)",
              }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text-primary)" }}>
                    {b.name}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>
                    {b.slug}.fastta.com
                  </div>
                </div>
                <Link href={`/dashboard/branch/${b.id}`} style={{
                  fontSize: 12, fontWeight: 600, padding: "6px 12px", borderRadius: 8,
                  background: "var(--color-brand-light)", color: "var(--color-brand)", textDecoration: "none"
                }}>
                  Enter Branch
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
