import { URL } from "@/config";
import { LoginResponse } from "@/utils/interfaces";
import { verify_status } from "@/utils/verify_status";

export async function handleLogin(payload: {
  email: string | null;
  password: string | null;
}): Promise<LoginResponse> {
  if (!payload.email || !payload.password) {
    throw new Error("Email and password are required");
  }

  try {
    const res: Response = await fetch(`${URL}auth_login&method=POST`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const ok = await verify_status(res);

    if (!ok) {
      throw new Error(`Failed to login: ${res.status}`);
    }

    const data: LoginResponse = await res.json();
    return data;
  } catch (err: unknown) {
    console.error("Login error:", err);
    throw err;
  }
}
