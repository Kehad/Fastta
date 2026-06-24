import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function DashboardIndex() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // 1. Check if they are an Organization Owner
  const { data: ownedOrg } = await supabase
    .from("businesses")
    .select("id")
    .eq("owner_id", user.id)
    .maybeSingle();

  if (ownedOrg) {
    redirect("/dashboard/org");
  }

  // 2. Check if they are Staff
  const { data: staffData } = await supabase
    .from("staff")
    .select("role, branch_id")
    .eq("id", user.id)
    .maybeSingle();

  if (staffData) {
    if (staffData.role === "org_admin") {
      redirect("/dashboard/org");
    } else if (staffData.branch_id) {
      redirect(`/dashboard/branch/${staffData.branch_id}`);
    }
  }

  // Fallback: If they have no role and no org, maybe send to store setup or a holding page
  // For now, redirect to login
  redirect("/login");
}
