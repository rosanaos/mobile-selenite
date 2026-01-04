import { URL } from "@/config";
import { verify_status } from "@/utils/verify_status";

export async function handleRegistration(payload: {
  name: string | null;
  email: string | null;
  password: string | null;
  birth: string | null;
}): Promise<[]> {
  if (!payload.name || !payload.email || !payload.password) {
    throw new Error("Email and password are required");
  }

  try {
    const res: Response = await fetch(`${URL}auth_register&method=POST`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const ok = await verify_status(res);

    if (!ok) {
      throw new Error(`Failed to register: ${res.status}`);
    }

    return await res.json();
  } catch (err: unknown) {
    console.error("Error registering:", err);
    throw err;
  }
}
