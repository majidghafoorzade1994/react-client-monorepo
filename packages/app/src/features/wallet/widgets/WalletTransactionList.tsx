import { StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import type { WalletTransaction } from "../model/types";
import { appFontFamily } from "../../../theme/fonts";

const formatMoney = (amount: number, currency: string) =>
  new Intl.NumberFormat("en", {
    currency,
    maximumFractionDigits: 0,
    style: "currency",
  }).format(amount);

export const WalletTransactionList = ({
  transactions,
}: {
  transactions: WalletTransaction[];
}) => {
  const { t } = useTranslation();

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>{t("wallet.transactions.title")}</Text>
      <View style={styles.list}>
        {transactions.map((transaction) => (
          <View key={transaction.id} style={styles.row}>
            <View style={styles.copy}>
              <Text style={styles.title}>{transaction.title}</Text>
              <Text style={styles.date}>
                {new Intl.DateTimeFormat("en", {
                  dateStyle: "medium",
                }).format(new Date(transaction.postedAt))}
              </Text>
            </View>
            <Text
              style={[
                styles.amount,
                transaction.amount >= 0 ? styles.credit : styles.debit,
              ]}
            >
              {formatMoney(transaction.amount, transaction.currency)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    gap: 12,
  },
  heading: {
    color: "#1d2723",
    fontFamily: appFontFamily,
    fontSize: 18,
    fontWeight: "800",
  },
  list: {
    backgroundColor: "#ffffff",
    borderColor: "#d9e4df",
    borderRadius: 8,
    borderWidth: 1,
  },
  row: {
    alignItems: "center",
    borderBottomColor: "#edf2ef",
    borderBottomWidth: 1,
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between",
    padding: 14,
  },
  copy: {
    flex: 1,
    gap: 4,
  },
  title: {
    color: "#1d2723",
    fontFamily: appFontFamily,
    fontSize: 15,
    fontWeight: "700",
  },
  date: {
    color: "#63736c",
    fontFamily: appFontFamily,
    fontSize: 13,
  },
  amount: {
    fontFamily: appFontFamily,
    fontSize: 14,
    fontWeight: "800",
  },
  credit: {
    color: "#186a48",
  },
  debit: {
    color: "#9b2d2d",
  },
});
