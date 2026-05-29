import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppRouter } from "../router";

export const HomeScreen = () => {
  const router = useAppRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.kicker}>Shared route</Text>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.body}>
        This screen lives in @repo/app and navigates through the shared router
        abstraction.
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.navigate("/details")}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>Open details</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    gap: 12,
    padding: 24,
    backgroundColor: "#f7f2e8",
  },
  kicker: {
    color: "#4f6f52",
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  title: {
    color: "#172018",
    fontSize: 38,
    fontWeight: "800",
  },
  body: {
    color: "#44504a",
    fontSize: 17,
    lineHeight: 24,
    maxWidth: 520,
  },
  button: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#172018",
    borderRadius: 8,
    marginTop: 8,
    minWidth: 132,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  pressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
});
