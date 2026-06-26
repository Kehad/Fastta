import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  const response = NextResponse.next({ request });
  const cookie = request.cookies.get("fastta_session")?.value;
  let user = null;

  if (cookie) {
    try {
      user = JSON.parse(cookie);
      if (typeof user === "string") user = JSON.parse(user);
    } catch {
      try {
        user = JSON.parse(decodeURIComponent(cookie));
        if (typeof user === "string") user = JSON.parse(user);
      } catch {}
    }
  }

  if (!user) {
    if (request.nextUrl.pathname.startsWith("/dashboard")) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }
    // If trying to access admin dashboard without being logged in, redirect to login
    if (
      request.nextUrl.pathname.startsWith("/admin") &&
      request.nextUrl.pathname !== "/admin/login" &&
      request.nextUrl.pathname !== "/admin/register"
    ) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
  }

  return response;
}