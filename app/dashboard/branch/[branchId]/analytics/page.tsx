import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";

export default async function AnalyticsPage({
  params,
}: {
  params: { branchId: string };
}) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const branchId = params.branchId;

  const { data: location } = await supabase
    .from("locations")
    .select("business_id")
    .eq("id", branchId)
    .single();

  if (!location) redirect("/login");

  // Fetch orders
  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .eq("location_id", branchId)
    .order("created_at", { ascending: false });

  // Fetch feedback
  const { data: feedback } = await supabase
    .from("feedback")
    .select("*")
    .eq("location_id", branchId)
    .order("created_at", { ascending: false });

  // Fetch menu items to find least ordered (usually org-wide or branch-wide)
  const { data: menuItems } = await supabase
    .from("menu_items")
    .select("id, name")
    .eq("business_id", location.business_id);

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
