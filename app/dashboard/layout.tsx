import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { MobileMenuProvider } from "@/components/MobileMenuContext";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <MobileMenuProvider>
      <div className="flex h-screen" style={{ background: "var(--color-page-bg)" }}>
        {children}
      </div>
    </MobileMenuProvider>
  );
}
