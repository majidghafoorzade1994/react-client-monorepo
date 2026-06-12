import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useAppRouter } from "@repo/config";
import { appFontFamily } from "../theme/fonts";

export const DetailsScreen = () => {
  const router = useAppRouter();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.kicker}>{t("details.kicker")}</Text>
      <Text style={styles.title}>{t("details.title")}</Text>
      <Text style={styles.body}>{t("details.body")}</Text>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          onPress={router.back}
          style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
        >
          <Text style={styles.secondaryButtonText}>{t("common.actions.back")}</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate("/", { replace: true })}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>{t("common.nav.home")}</Text>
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
    fontFamily: appFontFamily,
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  title: {
    color: "#132326",
    fontFamily: appFontFamily,
    fontSize: 38,
    fontWeight: "800",
  },
  body: {
    color: "#3d5155",
    fontFamily: appFontFamily,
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
    fontFamily: appFontFamily,
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryButtonText: {
    color: "#132326",
    fontFamily: appFontFamily,
    fontSize: 16,
    fontWeight: "700",
  },
});
