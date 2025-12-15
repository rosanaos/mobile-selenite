import { StyleSheet } from "react-native";

export default StyleSheet.create({
  post: {
    marginTop: 10,
    flexDirection: "column",
  },
  info: {
    flexDirection: "row",
    alignItems: "center",
  },
  smallAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  name: {
    marginLeft: 8,
    fontWeight: "bold",
  },
  text: {
    marginVertical: 10,
  },
  imgContent: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
  },
  flexH: {
    flexDirection: "row",
    marginTop: 10,
  },
  likeBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
  },
  likesCount: {
    marginLeft: 5,
  },
  commentBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  commentsCount: {
    marginLeft: 5,
  },
});
