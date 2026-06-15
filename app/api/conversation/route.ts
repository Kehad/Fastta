import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { slug, customer_name, table_number, guest_count, order_type, delivery_area, delivery_address } = await req.json();

  if (!slug) return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  if (!customer_name) return NextResponse.json({ error: "Name is required" }, { status: 400 });

  const supabase = createClient();

  const { data: loc } = await supabase
    .from("locations")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!loc) return NextResponse.json({ error: "Location not found" }, { status: 404 });

  const session_token = crypto.randomUUID();
  const guests = parseInt(guest_count, 10) || 1;
  const type = (order_type === "take_out" || order_type === "delivery") ? order_type : "eat_in";

  const { data: conv, error } = await supabase
    .from("conversations")
    .insert({
      location_id: loc.id,
      customer_name: customer_name || null,
      table_number: table_number || null,
      guest_count: guests,
      order_type: type,
      delivery_area: delivery_area || null,
      delivery_address: delivery_address || null,
      session_token,
      status: "open",
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Add initial context message for staff
  const orderTypeDisplay = type === "eat_in" ? "Eat In" : (type === "delivery" ? "Delivery" : "Take Out");
  const deliveryInfo = type === "delivery" ? ` - ${delivery_area}` : "";
  const locationInfo = type === "eat_in" ? ` joined Table ${table_number}` : ` selected ${orderTypeDisplay}${deliveryInfo}`;

  await supabase.from("messages").insert({
    conversation_id: conv.id,
    sender: "system",
    body: `📋 ${customer_name}${locationInfo} (${guests} plate${guests > 1 ? "s" : ""})`,
    type: "timeline_event",
  });

  return NextResponse.json({ conversation_id: conv.id, session_token });
}
