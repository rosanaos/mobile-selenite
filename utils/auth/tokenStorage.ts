import * as SecureStore from "expo-secure-store";

export async function saveToken(token: string): Promise<void> {
  try {
    await SecureStore.setItemAsync("authToken", token);
    console.log("Token saved securely.");
  } catch (error) {
    console.error("Error saving token:", error);
  }
}

export async function getToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync("authToken");
  } catch (error) {
    console.error("Error getting token:", error);
    return null;
  }
}

export async function deleteToken(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync("authToken");
    console.log("Token deleted securely.");
  } catch (error) {
    console.error("Error deleting token:", error);
  }
}
