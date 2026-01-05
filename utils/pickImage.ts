import * as ImagePicker from "expo-image-picker";

export default async function pickImage(option?: string) {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    alert("Permissão para aceder às imagens é necessária!");
    return;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect:
      option == "avatar"
        ? [1, 1]
        : option == "background"
        ? [16, 9]
        : undefined,
    base64: true,
    quality: 0.7,
  });

  return result;
}
