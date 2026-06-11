import { walletEn } from "../features/wallet/translations/en";

export const en = {
  translation: {
    common: {
      appName: "Starter Kit",
      nav: {
        home: "Home",
        details: "Details",
        wallet: "Wallet",
      },
      actions: {
        back: "Back",
      },
    },
    home: {
      kicker: "Shared route",
      title: "Home",
      body: "This screen lives in @repo/app and navigates through the shared router abstraction.",
      openDetails: "Open details",
    },
    details: {
      kicker: "Shared route",
      title: "Details",
      body: "The same route map is rendered by React Router on web and React Navigation on native.",
    },
    ...walletEn,
  },
};
