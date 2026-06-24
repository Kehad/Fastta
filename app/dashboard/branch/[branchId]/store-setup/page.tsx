import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import LaunchWidgetButton from "@/components/LaunchWidgetButton";
import InstallAppButton from "@/components/InstallAppButton";

export default async function StoreSetupPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div className="flex flex-col h-full p-6 bg-white overflow-y-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Store Setup</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your business profile, hours, and QR codes.</p>
      </div>

      <div className="flex flex-col gap-4 max-w-2xl">
        <Link href="/dashboard/settings" className="p-6 border border-gray-100 rounded-xl shadow-sm hover:border-gray-300 transition-colors block">
          <h2 className="text-lg font-semibold text-gray-800">Business Settings</h2>
          <p className="text-sm text-gray-500 mt-2">Update business name, logo, contact info, and operating hours.</p>
        </Link>
        
        <Link href="/dashboard/qr" className="p-6 border border-gray-100 rounded-xl shadow-sm hover:border-gray-300 transition-colors block">
          <h2 className="text-lg font-semibold text-gray-800">QR Code Generation</h2>
          <p className="text-sm text-gray-500 mt-2">Generate and download QR codes for tables and easy access.</p>
        </Link>

        <div className="p-6 border border-gray-100 rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800">Kitchen Display System</h2>
          <p className="text-sm text-gray-500 mt-2 mb-4">Open the KDS widget or install the standalone application on this device.</p>
          <div className="flex flex-col gap-3">
            <LaunchWidgetButton />
            <InstallAppButton />
          </div>
        </div>

        <div className="p-6 border border-gray-100 rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800">Website Customization</h2>
          <p className="text-sm text-gray-500 mt-2">Customize your auto-generated website storefront.</p>
        </div>
      </div>
    </div>
  );
}
