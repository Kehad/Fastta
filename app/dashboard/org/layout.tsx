import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

export default async function OrgDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Fetch the organization (business) the user belongs to
  // For owners, it's their business. For org_admins, it's the one linked to their staff record.
  let business = null;
  const { data: ownedBusiness } = await supabase
    .from("businesses")
    .select("*")
    .eq("owner_id", user.id)
    .single();

  if (ownedBusiness) {
    business = ownedBusiness;
  } else {
    // Check if they are an org admin
    const { data: staffData } = await supabase
      .from("staff")
      .select("*, businesses(*)")
      .eq("id", user.id)
      .in("role", ["org_admin"])
      .single();
    if (staffData && staffData.businesses) {
      business = staffData.businesses;
    }
  }

  if (!business) {
    // Not authorized to view org dashboard, redirect to branch dashboard if they have one, or a holding page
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
      <Sidebar business={business} context="org" />
      <div className="flex flex-col flex-1 min-w-0">
        <Topbar user={user} />
        <main className="flex-1 overflow-hidden">{children}</main>
      </div>
    </div>
  );
}
