import { usePathname, useRouter } from "next/navigation";
import { RIDER_ROUTES } from "@rider/lib/routes";

export function useRiderRouter() {
  const router = useRouter();
  const pathname = usePathname() ?? "";

  const goTo = (path: string): Promise<boolean> => {
    router.push(path);
    return Promise.resolve(true);
  };

  return {
    pathname,
    routes: RIDER_ROUTES,
    goToDashboard: () => goTo(RIDER_ROUTES.DASHBOARD),
    goToJobs: () => goTo(RIDER_ROUTES.JOBS),
    goToActive: () => goTo(RIDER_ROUTES.ACTIVE),
    goToProfile: () => goTo(RIDER_ROUTES.PROFILE),
  };
}
