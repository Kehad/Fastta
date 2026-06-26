import { NextRequest, NextResponse } from "next/server";
import { runQuery, getQueuePosition, getBranchMessageCount, getDb, saveDb } from "@/lib/supabase/mockDb";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Handle RPC Calls
    if (body.rpc) {
      const { rpc, args } = body;
      if (rpc === "get_queue_position") {
        const pos = getQueuePosition(args.p_order_id);
        return NextResponse.json({ data: pos, error: null });
      }
      if (rpc === "get_branch_message_count") {
        const count = getBranchMessageCount(args.b_id);
        return NextResponse.json({ data: count, error: null });
      }
      return NextResponse.json({ data: null, error: { message: `Unknown RPC function: ${rpc}` } }, { status: 400 });
    }

    // 2. Handle Custom Auth Actions
    if (body.action) {
      const db = getDb();

      if (body.action === "signUp") {
        const { email, password } = body.data;
        const existing = db.users?.find((u: any) => u.email === email);
        if (existing) {
          return NextResponse.json({ data: { user: null, session: null }, error: { message: "User already exists" } }, { status: 400 });
        }

        const newUserId = crypto.randomUUID();
        const newUser = { id: newUserId, email, password };
        db.users = db.users || [];
        db.users.push(newUser);
        saveDb(db);

        const response = NextResponse.json({
          data: {
            user: { id: newUserId, email },
            session: { access_token: "mock-token", user: { id: newUserId, email } }
          },
          error: null
        });

        // Set the session cookie containing serialized user info
        response.cookies.set("fastta_session", JSON.stringify({ id: newUserId, email }), {
          path: "/",
          httpOnly: false, // Make readable by client-side if needed, but safe
          maxAge: 60 * 60 * 24 * 7 // 1 week
        });

        return response;
      }

      if (body.action === "signInWithPassword") {
        const { email, password } = body.data;
        const user = db.users?.find((u: any) => u.email === email && u.password === password);
        if (!user) {
          return NextResponse.json({ data: { user: null, session: null }, error: { message: "Invalid login credentials" } }, { status: 400 });
        }

        const response = NextResponse.json({
          data: {
            user: { id: user.id, email },
            session: { access_token: "mock-token", user: { id: user.id, email } }
          },
          error: null
        });

        response.cookies.set("fastta_session", JSON.stringify({ id: user.id, email }), {
          path: "/",
          httpOnly: false,
          maxAge: 60 * 60 * 24 * 7
        });

        return response;
      }

      if (body.action === "signOut") {
        const response = NextResponse.json({ error: null });
        response.cookies.set("fastta_session", "", {
          path: "/",
          maxAge: 0
        });
        return response;
      }

      return NextResponse.json({ data: null, error: { message: `Unknown action: ${body.action}` } }, { status: 400 });
    }

    // 3. Handle Regular DB Queries
    const queryResult = runQuery(body);
    return NextResponse.json(queryResult);
  } catch (err: any) {
    console.error("Error in mock-db route:", err);
    return NextResponse.json({ data: null, error: { message: err.message || "Internal server error" } }, { status: 500 });
  }
}
