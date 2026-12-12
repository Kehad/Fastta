import React from "react";
import { ClientRoute } from "@/app/client-route";
import TrackRiderPage from "@customer/screens/track-rider";

export default function Page(): React.ReactElement {
  return (
    <ClientRoute>
      <TrackRiderPage />
    </ClientRoute>
  );
}
