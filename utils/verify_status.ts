import { router } from "expo-router";
import { useAuthStore } from "./auth/useAuthStore";

export async function verify_status(res: Response): Promise<boolean> {
  if (res.status === 401) {
    await useAuthStore.getState().logout();
    router.replace("/login");
    return false;
  }

  if (!res.ok) {
    return false;
  }

  return true;
}
