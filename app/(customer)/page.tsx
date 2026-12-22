import React from "react";
import { ClientRoute } from "@/app/client-route";
import MenuPage from "@customer/screens/index";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function Page(): React.ReactElement {
  return (
    <ClientRoute>
      <div>
        {/* <Button>Click Me</Button> */}
        <Link href='/manager' className="bg-blue-500 text-white px-4 py-2 rounded">
          Manager
        </Link>
        <Link href='/rider' className="bg-green-500 text-white px-4 py-2 rounded">
          Rider
        </Link>
        <Link href='/waiter' className="bg-yellow-500 text-white px-4 py-2 rounded">
          Waiter
        </Link>
      </div>
      <MenuPage />
    </ClientRoute>
  );
}
