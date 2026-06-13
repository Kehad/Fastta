import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import { MobileMenuProvider } from "@/components/MobileMenuContext";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: business } = await supabase
    .from("businesses")
    .select("*")
    .eq("owner_id", user.id)
    .single();

  return (
    <MobileMenuProvider>
      <div className="flex h-screen" style={{ background: "var(--color-page-bg)" }}>
        {/* App shell — white rounded card */}
        <div
          className="flex flex-1 m-4 overflow-hidden"
          style={{
            background: "var(--color-shell-bg)",
            borderRadius: "20px",
          }}
        >
          <Sidebar business={business} />
          <div className="flex flex-col flex-1 min-w-0">
            <Topbar user={user} />
            <main className="flex-1 overflow-hidden">{children}</main>
          </div>
        </div>
      </div>
    </MobileMenuProvider>
  );
}
