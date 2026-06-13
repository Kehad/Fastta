import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import OrdersTable from "@/components/OrdersTable";
import LaunchWidgetButton from "@/components/LaunchWidgetButton";

export default async function OrdersPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: business } = await supabase
    .from("businesses")
    .select("id")
    .eq("owner_id", user.id)
    .single();

  if (!business) {
    return <div className="p-8">Please create a business first.</div>;
  }

  return (
    <div className="flex flex-col h-full bg-[#FAFAFC]">
      <div className="flex justify-between items-center px-6 py-5 border-b border-[var(--color-border)] bg-white">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Orders</h1>
          <p className="text-[13px] text-[var(--color-text-tertiary)] mt-1">
            Manage your incoming orders and status
          </p>
        </div>
        <LaunchWidgetButton />
      </div>
      <div className="flex-1 overflow-auto p-6">
        <OrdersTable businessId={business.id} />
      </div>
    </div>
  );
}
