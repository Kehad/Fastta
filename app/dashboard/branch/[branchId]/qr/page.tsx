import { createClient } from "@/lib/supabase/server";
import QRManager from "@/components/QRManager";
import { redirect } from "next/navigation";

export default async function QRPage({
  params,
}: {
  params: { branchId: string };
}) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: location } = await supabase
    .from("locations")
    .select("*")
    .eq("id", params.branchId)
    .single();

  if (!location) {
    return <div>Location not found</div>;
  }

  return <QRManager businessId={location.business_id} initialLocations={[location]} />;
}
