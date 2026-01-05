import { URL } from "@/config";
import { ProfileOption } from "@/utils/interfaces";
import { verify_status } from "@/utils/verify_status";

export async function verifyUser(token: string): Promise<ProfileOption> {
  if (!token) {
    throw new Error("Token needed.");
  }

  try {
    const res: Response = await fetch(`${URL}auth_verify&method=GET`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const ok = await verify_status(res);

    if (!ok) {
      throw new Error(`Failed to verify user: ${res.status}`);
    }

    return await res.json();
  } catch (err: unknown) {
    console.error("Error verifying user:", err);
    throw err;
  }
}
