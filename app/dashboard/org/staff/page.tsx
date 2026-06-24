import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function StaffPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div className="flex flex-col h-full p-6 bg-white overflow-y-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Staff & Roles</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your team and their permissions.</p>
        </div>
        <button className="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
          Add Worker
        </button>
      </div>

      <div className="border border-gray-100 rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50/50 text-gray-500 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 font-medium">Name</th>
              <th className="px-6 py-4 font-medium">Role</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="px-6 py-4 text-gray-900 font-medium">Owner</td>
              <td className="px-6 py-4">Admin</td>
              <td className="px-6 py-4"><span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">Active</span></td>
              <td className="px-6 py-4 text-right"><button className="text-blue-600 hover:text-blue-800">Edit</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
