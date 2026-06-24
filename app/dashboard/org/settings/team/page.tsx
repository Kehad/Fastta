import { createClient } from "@/lib/supabase/server";
import TeamClient from "@/components/TeamClient";
import { redirect } from "next/navigation";

export default async function TeamSettingsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  let orgId = null;
  const { data: ownedOrg } = await supabase
    .from("businesses")
    .select("id, waiter_invite_code")
    .eq("owner_id", user.id)
    .maybeSingle();

  if (ownedOrg) {
    orgId = ownedOrg.id;
  } else {
    // If admin is viewing team
    const { data: staffData } = await supabase
      .from("staff")
      .select("business_id")
      .eq("id", user.id)
      .eq("role", "org_admin")
      .maybeSingle();
    
    orgId = staffData?.business_id;
  }

  if (!orgId) {
    return <div>Business not found</div>;
  }

  const { data: business } = await supabase
    .from("businesses")
    .select("waiter_invite_code")
    .eq("id", orgId)
    .single();

  // Fetch staff and their orders to compute stats
  const { data: staffData, error: staffError } = await supabase
    .from("staff")
    .select("id, name, created_at, role, orders(id, accepted_at)")
    .eq("business_id", orgId)
    .order("created_at", { ascending: true });

  if (staffError) {
    console.error("Error fetching staff and orders in Team Settings:", staffError);
  }

  const staffMembers = (staffData || []).map((staff: any) => {
    let acceptedToday = 0;
    let totalAccepted = staff.orders ? staff.orders.length : 0;
    
    if (staff.orders) {
      const todayStr = new Date().toDateString();
      staff.orders.forEach((o: any) => {
        if (o.accepted_at && new Date(o.accepted_at).toDateString() === todayStr) {
          acceptedToday++;
        }
      });
    }

    return {
      id: staff.id,
      name: staff.name,
      role: staff.role,
      created_at: staff.created_at,
      _stats: {
        accepted_today: acceptedToday,
        total_accepted: totalAccepted,
      }
    };
  });

  return (
    <TeamClient 
      businessId={orgId} 
      initialCode={business?.waiter_invite_code} 
      waiters={staffMembers}
    />
  );
}
