import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import BranchManagerClient from "@/components/BranchManagerClient";

export default async function OrgBranchesPage() {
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
    // Check if they are org admin
    const { data: staffData } = await supabase
      .from("staff")
      .select("business_id, role")
      .eq("id", user.id)
      .single();
      
    if (staffData && (staffData.role === "org_admin" || staffData.role === "org_owner")) {
      orgId = staffData.business_id;
    }
  }

  if (!orgId) {
    return <div className="p-8 text-[var(--color-text-secondary)]">You do not have permission to view or manage branches.</div>;
  }

  // Fetch branches
  const { data: locations } = await supabase
    .from("locations")
    .select("*")
    .eq("business_id", orgId)
    .order("created_at", { ascending: false });

  let branches = locations || [];

  // Fetch stats for each branch
  if (branches.length > 0) {
    const statsPromises = branches.map(async (branch: any) => {
      const { count } = await supabase
        .from("orders")
        .select("*", { count: "exact", head: true })
        .eq("location_id", branch.id);
      
      return {
        ...branch,
        total_orders: count || 0,
        active_hours: branch.allow_take_out || branch.allow_eat_in ? "Active Now" : "Closed"
      };
    });
    
    branches = await Promise.all(statsPromises);
  }

  return (
    <div className="flex flex-col h-full bg-[#FAFAFC]">
      <div className="flex justify-between items-center px-6 py-5 border-b border-[var(--color-border)] bg-white">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Branches</h1>
          <p className="text-[13px] text-[var(--color-text-tertiary)] mt-1">
            Manage your organization&apos;s locations
          </p>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6 max-w-4xl mx-auto w-full">
        <BranchManagerClient businessId={orgId} initialBranches={branches} />
      </div>
    </div>
  );
}
