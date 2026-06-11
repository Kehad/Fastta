import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { slug, customer_name, table_number } = await req.json();

  if (!slug) return NextResponse.json({ error: "Missing slug" }, { status: 400 });

  const supabase = createClient();

  const { data: loc } = await supabase
    .from("locations")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!loc) return NextResponse.json({ error: "Location not found" }, { status: 404 });

  const session_token = crypto.randomUUID();

  const { data: conv, error } = await supabase
    .from("conversations")
    .insert({
      location_id: loc.id,
      customer_name: customer_name || null,
      table_number: table_number || null,
      session_token,
      status: "open",
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ conversation_id: conv.id, session_token });
}
