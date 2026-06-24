import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";

export default async function AnalyticsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  let orgId = null;
  const { data: ownedOrg } = await supabase
    .from("businesses")
    .select("id")
    .eq("owner_id", user.id)
    .maybeSingle();

  if (ownedOrg) {
    orgId = ownedOrg.id;
  } else {
    const { data: staffData } = await supabase
      .from("staff")
      .select("business_id")
      .eq("id", user.id)
      .eq("role", "org_admin")
      .maybeSingle();
    orgId = staffData?.business_id;
  }

  if (!orgId) redirect("/login");

  // Fetch orders
  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .eq("business_id", orgId)
    .order("created_at", { ascending: false });

  // Fetch feedback
  const { data: feedback } = await supabase
    .from("feedback")
    .select("*")
    .eq("business_id", orgId)
    .order("created_at", { ascending: false });

  // Fetch menu items to find least ordered
  const { data: menuItems } = await supabase
    .from("menu_items")
    .select("id, name")
    .eq("business_id", orgId);

  return (
    <div style={{ padding: "32px", height: "100%", overflowY: "auto", background: "var(--color-shell-bg)", borderRadius: 20 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: "var(--color-text-primary)" }}>Analytics</h1>
      
      <AnalyticsDashboard 
        orders={orders ?? []}
        feedback={feedback ?? []}
        menuItems={menuItems ?? []}
      />
    </div>
  );
}
