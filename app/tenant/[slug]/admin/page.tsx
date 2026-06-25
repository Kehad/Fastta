import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import WaiterDashboardClient from "@/components/WaiterDashboardClient";

export default async function WaiterDashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: waiter, error: waiterError } = await supabase
    .from("staff")
    .select("business_id, name, id, branch_id")
    .eq("id", user.id)
    .single();

  if (waiterError && waiterError.code !== "PGRST116") {
    console.error("Error fetching waiter profile:", waiterError);
  }

  if (!waiter) {
    // Maybe they are a business owner or an invalid waiter account
    return (
      <div style={{ padding: 40, textAlign: "center", fontFamily: "sans-serif" }}>
        <h2>Access Denied</h2>
        <p>You do not have a registered staff account for this branch.</p>
        <p style={{ fontSize: 12, color: "#666", marginTop: 10 }}>If you recently registered, please ensure your manager provided a valid invite code.</p>
        <a href="/admin/login" style={{ color: "blue", textDecoration: "underline", display: "block", marginTop: 20 }}>Return to Login</a>
      </div>
    );
  }

  const { data: business, error: bizError } = await supabase
    .from("businesses")
    .select("name")
    .eq("id", waiter.business_id)
    .single();
    
  if (bizError) {
    console.error("Error fetching business for waiter:", bizError);
  }

  return (
    <WaiterDashboardClient 
      waiterId={waiter.id} 
      waiterName={waiter.name} 
      businessId={waiter.business_id} 
      businessName={business?.name ?? "Business"} 
      branchId={waiter.branch_id}
    />
  );
}
