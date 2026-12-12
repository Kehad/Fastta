export const RIDER_ROUTES = {
  DASHBOARD: "/rider",
  JOBS: "/rider/jobs",
  ACTIVE: "/rider/active",
  PROFILE: "/rider/profile",
} as const;

export type RiderRoute = (typeof RIDER_ROUTES)[keyof typeof RIDER_ROUTES];
