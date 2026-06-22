import { createClient } from "@/lib/supabase/server";
import TeamClient from "@/components/TeamClient";

export default async function TeamSettingsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: business } = await supabase
    .from("businesses")
    .select("id, waiter_invite_code")
    .eq("owner_id", user!.id)
    .single();

  if (!business) {
    return <div>Business not found</div>;
  }

  // Fetch waiters and their orders to compute stats
  const { data: waitersData } = await supabase
    .from("waiters")
    .select("id, name, created_at, orders(id, accepted_at)")
    .eq("business_id", business.id)
    .order("created_at", { ascending: true });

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
