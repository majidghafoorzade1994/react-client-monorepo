export type WalletSummary = {
  availableBalance: number;
  currency: string;
  pendingAmount: number;
  lastUpdated: string;
};

export type WalletTransaction = {
  id: string;
  title: string;
  amount: number;
  currency: string;
  postedAt: string;
};
