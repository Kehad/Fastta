import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { slug, customer_name, table_number, guest_count, order_type } = await req.json();

  if (!slug) return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  if (!customer_name || !table_number) return NextResponse.json({ error: "Name and table number are required" }, { status: 400 });

  const supabase = createClient();

  const { data: loc } = await supabase
    .from("locations")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!loc) return NextResponse.json({ error: "Location not found" }, { status: 404 });

  const session_token = crypto.randomUUID();
  const guests = parseInt(guest_count, 10) || 1;
  const type = order_type === "take_out" ? "take_out" : "eat_in";

  const { data: conv, error } = await supabase
    .from("conversations")
    .insert({
      location_id: loc.id,
      customer_name: customer_name || null,
      table_number: table_number || null,
      guest_count: guests,
      order_type: type,
      session_token,
      status: "open",
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Add initial context message for staff
  const orderTypeDisplay = type === "eat_in" ? "Eat In" : "Take Out";
  await supabase.from("messages").insert({
    conversation_id: conv.id,
    sender: "system",
    body: `📋 ${customer_name} joined Table ${table_number} (${orderTypeDisplay}, ${guests} plate${guests > 1 ? "s" : ""})`,
    type: "timeline_event",
  });

  return NextResponse.json({ conversation_id: conv.id, session_token });
}
