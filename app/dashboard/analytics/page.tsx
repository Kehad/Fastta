import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";

export default async function AnalyticsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: business } = await supabase
    .from("businesses")
    .select("*")
    .eq("owner_id", user.id)
    .single();

  if (!business) redirect("/login");

  // Fetch orders
  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .eq("business_id", business.id)
    .order("created_at", { ascending: false });

  // Fetch feedback
  const { data: feedback } = await supabase
    .from("feedback")
    .select("*")
    .eq("business_id", business.id)
    .order("created_at", { ascending: false });

  // Fetch menu items to find least ordered
  const { data: menuItems } = await supabase
    .from("menu_items")
    .select("id, name")
    .eq("business_id", business.id);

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
