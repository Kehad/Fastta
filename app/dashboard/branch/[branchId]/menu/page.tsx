import { createClient } from "@/lib/supabase/server";
import MenuManager from "@/components/MenuManager";
import { redirect } from "next/navigation";

export default async function MenuPage({
  params,
}: {
  params: { branchId: string };
}) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: location } = await supabase
    .from("locations")
    .select("id, name, slug, business_id, businesses(type)")
    .eq("id", params.branchId)
    .single();

  if (!location) {
    return <div>Location not found</div>;
  }

  // A branch menu page should ideally only show its own items, or global items.
  // For now, let's pass all items for this business but we could filter by location_id.
  const { data: menuItems } = await supabase
    .from("menu_items")
    .select("*")
    .eq("business_id", location.business_id)
    .order("category")
    .order("name");

  return (
    <MenuManager
      businessId={location.business_id}
      businessType={(location.businesses as any)?.type ?? ""}
      locations={[location]}
      initialItems={menuItems ?? []}
    />
  );
}
