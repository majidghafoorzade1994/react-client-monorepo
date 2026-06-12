import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useAppRouter } from "@repo/config";
import { appFontFamily } from "../theme/fonts";

export const HomeScreen = () => {
  const router = useAppRouter();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.kicker}>{t("home.kicker")}</Text>
      <Text style={styles.title}>{t("home.title")}</Text>
      <Text style={styles.body}>{t("home.body")}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.navigate("/details")}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>{t("home.openDetails")}</Text>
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
    fontFamily: appFontFamily,
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  title: {
    color: "#172018",
    fontFamily: appFontFamily,
    fontSize: 38,
    fontWeight: "800",
  },
  body: {
    color: "#44504a",
    fontFamily: appFontFamily,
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
    fontFamily: appFontFamily,
    fontSize: 16,
    fontWeight: "700",
  },
});
