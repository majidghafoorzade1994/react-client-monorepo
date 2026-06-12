import { StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import type { WalletSummary } from "../model/types";
import { appFontFamily } from "../../../theme/fonts";

const formatMoney = (amount: number, currency: string) =>
  new Intl.NumberFormat("en", {
    currency,
    maximumFractionDigits: 0,
    style: "currency",
  }).format(amount);

export const WalletBalanceCard = ({ summary }: { summary: WalletSummary }) => {
  const { t } = useTranslation();

  return (
    <View style={styles.card}>
      <Text style={styles.label}>{t("wallet.balance.available")}</Text>
      <Text style={styles.amount}>
        {formatMoney(summary.availableBalance, summary.currency)}
      </Text>
      <Text style={styles.meta}>
        {t("wallet.balance.pending", {
          amount: formatMoney(summary.pendingAmount, summary.currency),
        })}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#173f35",
    borderRadius: 8,
    gap: 8,
    padding: 20,
  },
  label: {
    color: "#cbe4dc",
    fontFamily: appFontFamily,
    fontSize: 14,
    fontWeight: "700",
  },
  amount: {
    color: "#ffffff",
    fontFamily: appFontFamily,
    fontSize: 34,
    fontWeight: "800",
  },
  meta: {
    color: "#dceee8",
    fontFamily: appFontFamily,
    fontSize: 14,
  },
});
