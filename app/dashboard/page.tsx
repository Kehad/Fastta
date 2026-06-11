import { createClient } from "@/lib/supabase/server";
import InboxClient from "@/components/InboxClient";

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: business } = await supabase
    .from("businesses")
    .select("*")
    .eq("owner_id", user!.id)
    .single();

  const { data: conversations } = await supabase
    .from("conversations")
    .select(`
      *,
      locations ( name, business_id )
    `)
    .order("last_message_at", { ascending: false });

  return (
    <InboxClient
      businessId={business?.id ?? null}
      initialConversations={conversations ?? []}
    />
  );
}
