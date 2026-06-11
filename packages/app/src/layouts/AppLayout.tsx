import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useAppRouter } from "@repo/config";
import type { LayoutComponent } from "@repo/config";

export const AppLayout: LayoutComponent = ({ children }) => {
  const router = useAppRouter();
  const { t } = useTranslation();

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
          <Text style={styles.brandText}>{t("common.appName")}</Text>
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
            <Text style={styles.navText}>{t("common.nav.home")}</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate("/details")}
            style={({ pressed }) => [
              styles.navButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.navText}>{t("common.nav.details")}</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate("/wallet")}
            style={({ pressed }) => [
              styles.navButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.navText}>{t("common.nav.wallet")}</Text>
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
    flexWrap: "wrap",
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
