import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import WaiterDashboardClient from "@/components/WaiterDashboardClient";

export default async function WaiterDashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/waiter/login");
  }

  const { data: waiter } = await supabase
    .from("waiters")
    .select("business_id, name, id")
    .eq("id", user.id)
    .single();

  if (!waiter) {
    // Maybe they are a business owner or an invalid waiter account
    return (
      <div style={{ padding: 40, textAlign: "center", fontFamily: "sans-serif" }}>
        <h2>Access Denied</h2>
        <p>You do not have a registered waiter account.</p>
        <a href="/waiter/login" style={{ color: "blue", textDecoration: "underline" }}>Return to Login</a>
      </div>
    );
  }

  const { data: business } = await supabase
    .from("businesses")
    .select("name")
    .eq("id", waiter.business_id)
    .single();

  return (
    <WaiterDashboardClient 
      waiterId={waiter.id} 
      waiterName={waiter.name} 
      businessId={waiter.business_id} 
      businessName={business?.name ?? "Business"} 
    />
  );
}
