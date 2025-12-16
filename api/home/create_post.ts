import { URL } from "@/config";

export async function createPost(
  token: string,
  payload: { text: string | null; image: string | null; mime: string | null }
) {
  const response = await fetch(`${URL}posts&method=POST`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Failed to publish: ${response.status}`);
  }

  return response.json();
}
