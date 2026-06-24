import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import OrgBranchStaffClient from "@/components/OrgBranchStaffClient";

export default async function OrgBranchStaffPage({ params }: { params: { branchId: string } }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  let orgId = null;

  // Check org permissions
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
      .select("business_id, role")
      .eq("id", user.id)
      .single();
      
    if (staffData && (staffData.role === "org_admin" || staffData.role === "org_owner")) {
      orgId = staffData.business_id;
    }
  }

  if (!orgId) {
    return <div className="p-8 text-[var(--color-text-secondary)]">You do not have permission to manage this organization.</div>;
  }

  // Verify branch belongs to org
  const { data: branch } = await supabase
    .from("locations")
    .select("id, name, staff_invite_code")
    .eq("id", params.branchId)
    .eq("business_id", orgId)
    .single();

  if (!branch) {
    return <div className="p-8 text-[var(--color-text-secondary)]">Branch not found.</div>;
  }

  // Fetch branch staff
  const { data: staffList } = await supabase
    .from("staff")
    .select("*")
    .eq("branch_id", branch.id)
    .order("created_at", { ascending: false });

  return (
    <div className="flex flex-col h-full bg-[#FAFAFC]">
      <div className="flex justify-between items-center px-6 py-5 border-b border-[var(--color-border)] bg-white">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Manage Staff: {branch.name}</h1>
          <p className="text-[13px] text-[var(--color-text-tertiary)] mt-1">
            Generate invite codes and designate roles for this branch.
          </p>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6 max-w-4xl mx-auto w-full">
        <OrgBranchStaffClient 
          branchId={branch.id} 
          branchName={branch.name} 
          initialInviteCode={branch.staff_invite_code}
          initialStaff={staffList || []} 
        />
      </div>
    </div>
  );
}
