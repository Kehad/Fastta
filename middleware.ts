import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  // First, handle Supabase auth session update
  const response = await updateSession(request);
  if (response.headers.get("x-middleware-rewrite")) {
    return response;
  }

  const url = request.nextUrl.clone();
  
  // Get hostname (e.g., 'fastta.com', 'chickenrepublic-ikeja.fastta.com', 'branch.localhost:3000')
  const hostname = request.headers.get("host") || "";
  
  // Determine if it's a subdomain
  // Exclude main domain, www, and raw localhost (no subdomain)
  const isSubdomain = 
    hostname !== "fastta.com" &&
    hostname !== "www.fastta.com" &&
    !hostname.startsWith("localhost:") &&
    !hostname.startsWith("127.0.0.1:");

  if (isSubdomain) {
    // Extract the subdomain (e.g., "chickenrepublic-ikeja")
    const subdomain = hostname.split(".")[0];
    
    // Rewrite to /tenant/[subdomain]/[...path]
    url.pathname = `/tenant/${subdomain}${url.pathname}`;
    return NextResponse.rewrite(url);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
