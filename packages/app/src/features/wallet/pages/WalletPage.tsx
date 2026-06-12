import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useWalletOverview } from "../hooks/useWalletOverview";
import { WalletBalanceCard } from "../widgets/WalletBalanceCard";
import { WalletTransactionList } from "../widgets/WalletTransactionList";
import { appFontFamily } from "../../../theme/fonts";

export const WalletPage = () => {
  const { t } = useTranslation();
  const { isLoading, summary, transactions } = useWalletOverview();

  if (isLoading || !summary) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator />
        <Text style={styles.loadingText}>{t("wallet.loading")}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.kicker}>{t("wallet.kicker")}</Text>
        <Text style={styles.title}>{t("wallet.title")}</Text>
        <Text style={styles.body}>{t("wallet.body")}</Text>
      </View>
      <WalletBalanceCard summary={summary} />
      <WalletTransactionList transactions={transactions} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 20,
    padding: 24,
    backgroundColor: "#f4f8f6",
  },
  header: {
    gap: 8,
  },
  kicker: {
    color: "#36705c",
    fontFamily: appFontFamily,
    fontSize: 13,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  title: {
    color: "#17231f",
    fontFamily: appFontFamily,
    fontSize: 34,
    fontWeight: "800",
  },
  body: {
    color: "#4f625b",
    fontFamily: appFontFamily,
    fontSize: 16,
    lineHeight: 23,
    maxWidth: 560,
  },
  loading: {
    alignItems: "center",
    flex: 1,
    gap: 12,
    justifyContent: "center",
    padding: 24,
  },
  loadingText: {
    color: "#4f625b",
    fontFamily: appFontFamily,
    fontSize: 15,
  },
});
