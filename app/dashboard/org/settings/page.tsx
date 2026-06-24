import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import LogoUploader from "@/components/LogoUploader";

export default async function SettingsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  let orgId = null;
  let business = null;

  const { data: ownedOrg } = await supabase
    .from("businesses")
    .select("*")
    .eq("owner_id", user.id)
    .maybeSingle();

  if (ownedOrg) {
    orgId = ownedOrg.id;
    business = ownedOrg;
  } else {
    const { data: staffData } = await supabase
      .from("staff")
      .select("business_id")
      .eq("id", user.id)
      .single();
    orgId = staffData?.business_id;
    
    if (orgId) {
      const { data: staffOrg } = await supabase
        .from("businesses")
        .select("*")
        .eq("id", orgId)
        .single();
      business = staffOrg;
    }
  }

  if (!business) {
    return <div className="p-8 text-[var(--color-text-secondary)]">Please create an organization first.</div>;
  }

  return (
    <div className="flex flex-col h-full bg-[#FAFAFC]">
      <div className="flex justify-between items-center px-6 py-5 border-b border-[var(--color-border)] bg-white">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Settings</h1>
          <p className="text-[13px] text-[var(--color-text-tertiary)] mt-1">
            Manage your organization preferences
          </p>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6 max-w-3xl">
        
        {/* Business Settings */}
        <div className="bg-white rounded-2xl border border-[var(--color-border)] overflow-hidden mb-6">
          <div className="px-6 py-5 border-b border-[var(--color-border)]">
            <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Organization Profile</h2>
            <p className="text-[13px] text-[var(--color-text-tertiary)] mt-1">
              Basic info about your organization
            </p>
          </div>
          <div className="p-6">
            <div className="mb-4">
              <label className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-2">Organization Name</label>
              <input 
                type="text" 
                disabled 
                value={business.name || ""} 
                className="w-full p-3 rounded-xl border border-[var(--color-border)] bg-[#F9F9FB] text-[var(--color-text-secondary)]" 
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-2">Organization Logo</label>
              <LogoUploader businessId={business.id} initialLogoUrl={business.logo_url || null} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
