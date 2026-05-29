import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppRouter } from "../router";

export const DetailsScreen = () => {
  const router = useAppRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.kicker}>Shared route</Text>
      <Text style={styles.title}>Details</Text>
      <Text style={styles.body}>
        The same route map is rendered by React Router on web and React
        Navigation on native.
      </Text>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          onPress={router.back}
          style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
        >
          <Text style={styles.secondaryButtonText}>Back</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate("/", { replace: true })}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>Home</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    gap: 12,
    padding: 24,
    backgroundColor: "#eef5f6",
  },
  kicker: {
    color: "#3f6870",
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  title: {
    color: "#132326",
    fontSize: 38,
    fontWeight: "800",
  },
  body: {
    color: "#3d5155",
    fontSize: 17,
    lineHeight: 24,
    maxWidth: 520,
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 8,
  },
  button: {
    alignItems: "center",
    backgroundColor: "#132326",
    borderRadius: 8,
    minWidth: 96,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  secondaryButton: {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderColor: "#b9c8cb",
    borderRadius: 8,
    borderWidth: 1,
    minWidth: 96,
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
  secondaryButtonText: {
    color: "#132326",
    fontSize: 16,
    fontWeight: "700",
  },
});
