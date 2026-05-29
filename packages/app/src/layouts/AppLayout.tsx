import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppRouter } from "../router";
import type { LayoutComponent } from "../router";

export const AppLayout: LayoutComponent = ({ children }) => {
  const router = useAppRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate("/", { replace: true })}
          style={({ pressed }) => [
            styles.brandButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.brandText}>Starter Kit</Text>
        </Pressable>
        <View style={styles.nav}>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate("/")}
            style={({ pressed }) => [
              styles.navButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.navText}>Home</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate("/details")}
            style={({ pressed }) => [
              styles.navButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.navText}>Details</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    alignItems: "center",
    borderBottomColor: "#dce3df",
    borderBottomWidth: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  brandButton: {
    borderRadius: 6,
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  brandText: {
    color: "#172018",
    fontSize: 18,
    fontWeight: "800",
  },
  nav: {
    flexDirection: "row",
    gap: 8,
  },
  navButton: {
    borderColor: "#c7d2cc",
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  navText: {
    color: "#25342b",
    fontSize: 14,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.72,
  },
  content: {
    flex: 1,
  },
});
