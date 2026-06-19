import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Home</Text>
      <Link href="/detail" style={styles.link}>
        Go to detail →
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#101028",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  title: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "600",
  },
  link: {
    color: "#8ab4ff",
    fontSize: 18,
  },
});
