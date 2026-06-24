import { createClient } from "@/lib/supabase/server";
import InboxClient from "@/components/InboxClient";

export default async function MessagesPage({
  params,
}: {
  params: { branchId: string };
}) {
  const supabase = createClient();
  
  const { data: conversations } = await supabase
    .from("conversations")
    .select(`*, locations(name, business_id)`)
    .eq("location_id", params.branchId)
    .order("last_message_at", { ascending: false });

  return (
    <InboxClient
      contextId={params.branchId}
      contextType="branch"
      initialConversations={conversations ?? []}
    />
  );
}
