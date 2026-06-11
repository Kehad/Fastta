import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { conversation_id, body, session_token } = await req.json();

  if (!conversation_id || !body || !session_token) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const supabase = createClient();

  // Verify session token matches conversation
  const { data: conv, error: convErr } = await supabase
    .from("conversations")
    .select("id")
    .eq("id", conversation_id)
    .eq("session_token", session_token)
    .single();

  if (convErr || !conv) {
    return NextResponse.json({ error: "Invalid session" }, { status: 403 });
  }

  const { error } = await supabase.from("messages").insert({
    conversation_id,
    sender: "customer",
    body,
  });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await supabase
    .from("conversations")
    .update({ last_message_at: new Date().toISOString() })
    .eq("id", conversation_id);

  return NextResponse.json({ ok: true });
}
