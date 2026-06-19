import { StyleSheet, Text, View } from "react-native";

export default function DetailScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Detail</Text>
      <Text style={styles.hint}>
        Swipe back fast from the left edge and watch the background behind this
        screen — you&apos;ll see a white flash even though the app is dark.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#101028",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 12,
  },
  title: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "600",
  },
  hint: {
    color: "#9aa0b4",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
});
