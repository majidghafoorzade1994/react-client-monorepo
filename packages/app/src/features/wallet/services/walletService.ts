import type { WalletSummary, WalletTransaction } from "../model/types";

const walletSummary: WalletSummary = {
  availableBalance: 12845000,
  currency: "IRR",
  pendingAmount: 420000,
  lastUpdated: "2026-06-02T09:00:00.000Z",
};

const walletTransactions: WalletTransaction[] = [
  {
    id: "txn-001",
    title: "BNPL repayment",
    amount: -850000,
    currency: "IRR",
    postedAt: "2026-06-01T16:20:00.000Z",
  },
  {
    id: "txn-002",
    title: "Wallet top-up",
    amount: 2500000,
    currency: "IRR",
    postedAt: "2026-05-31T11:45:00.000Z",
  },
  {
    id: "txn-003",
    title: "Direct debit payment",
    amount: -320000,
    currency: "IRR",
    postedAt: "2026-05-30T08:10:00.000Z",
  },
];

export const walletService = {
  async getSummary() {
    return walletSummary;
  },

  async getTransactions() {
    return walletTransactions;
  },
};
