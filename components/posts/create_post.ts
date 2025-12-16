import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  closeBtn: {
    padding: 5,
  },
  closeText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  username: {
    marginLeft: 10,
    fontWeight: "bold",
  },
  tag: {
    marginLeft: 10,
    fontSize: 12,
    color: "#888",
  },
  textInput: {
    height: 120,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    textAlignVertical: "top",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  uploadBtn: {
    backgroundColor: "#eee",
    padding: 10,
    borderRadius: 6,
  },
  uploadText: {
    color: "#333",
  },
  publishBtn: {
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 6,
  },
  publishText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
