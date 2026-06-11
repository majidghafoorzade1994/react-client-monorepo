import { useEffect, useState } from "react";
import { walletService } from "../services/walletService";
import type { WalletSummary, WalletTransaction } from "../model/types";

type WalletOverviewState = {
  isLoading: boolean;
  summary: WalletSummary | null;
  transactions: WalletTransaction[];
};

export const useWalletOverview = () => {
  const [state, setState] = useState<WalletOverviewState>({
    isLoading: true,
    summary: null,
    transactions: [],
  });

  useEffect(() => {
    let isMounted = true;

    const loadWallet = async () => {
      const [summary, transactions] = await Promise.all([
        walletService.getSummary(),
        walletService.getTransactions(),
      ]);

      if (isMounted) {
        setState({ isLoading: false, summary, transactions });
      }
    };

    void loadWallet();

    return () => {
      isMounted = false;
    };
  }, []);

  return state;
};
