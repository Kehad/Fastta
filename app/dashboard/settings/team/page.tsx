import { createClient } from "@/lib/supabase/server";
import TeamClient from "@/components/TeamClient";

export default async function TeamSettingsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: business, error: businessError } = await supabase
    .from("businesses")
    .select("id, waiter_invite_code")
    .eq("owner_id", user!.id)
    .limit(1)
    .single();

  if (businessError) {
    return (
      <div style={{ padding: 40, color: "red", fontFamily: "sans-serif" }}>
        <h3>Database Error</h3>
        <p>{businessError.message}</p>
        <p style={{ fontSize: 13, color: "#666", marginTop: 10 }}>
          This usually means your latest database migrations (like `015_waiters.sql`) have not been pushed to this Supabase project. Try running `npx supabase db push`.
        </p>
      </div>
    );
  }

  if (!business) {
    return <div>Business not found</div>;
  }

  // Fetch waiters and their orders to compute stats
  const { data: waitersData, error: waitersError } = await supabase
    .from("waiters")
    .select("id, name, created_at, orders(id, accepted_at)")
    .eq("business_id", business.id)
    .order("created_at", { ascending: true });

  if (waitersError) {
    console.error("Error fetching waiters and orders in Team Settings:", waitersError);
  }

  const waiters = (waitersData || []).map((waiter: any) => {
    let acceptedToday = 0;
    let totalAccepted = waiter.orders ? waiter.orders.length : 0;
    
    if (waiter.orders) {
      const todayStr = new Date().toDateString();
      waiter.orders.forEach((o: any) => {
        if (o.accepted_at && new Date(o.accepted_at).toDateString() === todayStr) {
          acceptedToday++;
        }
      });
    }

    return {
      id: waiter.id,
      name: waiter.name,
      created_at: waiter.created_at,
      _stats: {
        accepted_today: acceptedToday,
        total_accepted: totalAccepted,
      }
    };
  });

  return (
    <TeamClient 
      businessId={business.id} 
      initialCode={business.waiter_invite_code} 
      waiters={waiters}
    />
  );
}
