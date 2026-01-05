import { URL } from "@/config";
import { ProfileOption } from "@/utils/interfaces";
import { verify_status } from "@/utils/verify_status";

export async function getCommunitiesFromUser(
  token: string,
  user_id: string | number | undefined
): Promise<ProfileOption[]> {
  if (!user_id) {
    throw new Error("It's needed an user_id to see communities");
  }

  try {
    const res: Response = await fetch(
      `${URL}communities_user&id=${user_id}&method=GET`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const ok = await verify_status(res);

    if (!ok) {
      throw new Error(`Failed to get communities from user: ${res.status}`);
    }

    return await res.json();
  } catch (err: unknown) {
    console.error("Error getting communities from use r:", err);
    throw err;
  }
}
