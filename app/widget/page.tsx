import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import WidgetClient from "./WidgetClient";

export default async function WidgetPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: business } = await supabase
    .from("businesses")
    .select("id, name")
    .eq("owner_id", user.id)
    .single();

  if (!business) {
    return <div style={{ padding: 20 }}>Please create a business first.</div>;
  }

  return <WidgetClient businessId={business.id} businessName={business.name} />;
}
