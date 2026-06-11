import { createClient } from "@/lib/supabase/server";
import MenuManager from "@/components/MenuManager";

export default async function MenuPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: business } = await supabase
    .from("businesses")
    .select("*")
    .eq("owner_id", user!.id)
    .single();

  const { data: locations } = await supabase
    .from("locations")
    .select("id, name, slug")
    .eq("business_id", business?.id ?? "");

  const { data: menuItems } = await supabase
    .from("menu_items")
    .select("*")
    .eq("business_id", business?.id ?? "")
    .order("category")
    .order("name");

  return (
    <MenuManager
      businessId={business?.id ?? ""}
      businessType={business?.type ?? ""}
      locations={locations ?? []}
      initialItems={menuItems ?? []}
    />
  );
}
