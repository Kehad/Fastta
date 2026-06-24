import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

export default async function BranchDashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { branchId: string };
}) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Verify access to this branch
  // User must be org_owner, org_admin, or assigned to this branch
  
  const { data: branch } = await supabase
    .from("locations")
    .select("*, businesses(*)")
    .eq("id", params.branchId)
    .single();

  if (!branch) {
    redirect("/dashboard/org"); // Not found
  }

  const { data: staffData } = await supabase
    .from("staff")
    .select("*")
    .eq("id", user.id)
    .single();

  const isOwner = branch.businesses?.owner_id === user.id;
  const isOrgAdmin = staffData?.role === "org_admin" && staffData?.business_id === branch.business_id;
  const isBranchStaff = staffData?.branch_id === params.branchId;

  if (!isOwner && !isOrgAdmin && !isBranchStaff) {
    redirect("/login");
  }

  return (
    <div
      className="flex flex-1 m-4 overflow-hidden"
      style={{
        background: "var(--color-shell-bg)",
        borderRadius: "20px",
      }}
    >
      <Sidebar business={branch.businesses} context="branch" branchId={params.branchId} />
      <div className="flex flex-col flex-1 min-w-0">
        <Topbar user={user} />
        <main className="flex-1 overflow-hidden">{children}</main>
      </div>
    </div>
  );
}
