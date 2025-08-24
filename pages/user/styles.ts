import { StyleSheet } from "react-native";
// Se você não usa 'themas' nem 'Dimensions', remova-os para evitar erro de import não utilizado

export const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: "#f8f8f8",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 100,
    color: "#333",
  },
  bio: {
    fontSize: 16,
    color: "#666",
    marginTop: 25,
    textAlign: 'justify',
    paddingHorizontal: 30,
    lineHeight: 22,
  },
  logoutButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
  },
});
