import { createClient } from "@/lib/supabase/server";
import QRManager from "@/components/QRManager";

export default async function QRPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: business } = await supabase
    .from("businesses")
    .select("*")
    .eq("owner_id", user!.id)
    .single();

  const { data: locations } = await supabase
    .from("locations")
    .select("*")
    .eq("business_id", business?.id)
    .order("created_at");

  return <QRManager businessId={business?.id} initialLocations={locations ?? []} />;
}
