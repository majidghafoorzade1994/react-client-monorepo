import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useAppRouter } from "@repo/config";
import type { LayoutComponent, RoutePath, ShellComponent } from "@repo/config";
import { House, Scroll, Wallet } from "lucide-react-native";
import { appFontFamily } from "../theme/fonts";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: "100%",
    backgroundColor: "#f3f3f3",
  },
  pageContent: {
    flex: 1,
    borderBottomColor: "#eee",
    borderBottomWidth: 1,
  },
  bottomNavbar: {
    backgroundColor: "white",
    padding: 12,
    display: "flex",
    flexDirection: "row",
    height: 64,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    borderRadius: 8,
  },
  navLabel: {
    color: "#999",
    fontFamily: appFontFamily,
    fontSize: 10,
    fontWeight: "700",
  },
  navLabelActive: {
    color: "#2563eb",
  },
});

type NavItem = {
  title: string;
  path: RoutePath;
  icon: typeof House;
};

const NavItems: NavItem[] = [
  {
    title: "common.nav.home",
    path: "/",
    icon: House,
  },
  {
    title: "common.nav.details",
    path: "/details",
    icon: Scroll,
  },
  {
    title: "common.nav.wallet",
    path: "/wallet",
    icon: Wallet,
  },
];

export const AppLayout: LayoutComponent = ({ children }) => {
  return <ScrollView style={styles.pageContent}>{children}</ScrollView>;
};

export const AppShell: ShellComponent = ({
  children,
  showBottomNavbar = true,
}) => {
  return (
    <View style={styles.container}>
      {children}
      {showBottomNavbar ? <BottomNavbar /> : null}
    </View>
  );
};

const BottomNavbar = () => {
  const router = useAppRouter();
  const { t } = useTranslation();

  return (
    <View style={styles.bottomNavbar}>
      {NavItems.map((item) => {
        const isActive = item.path === router.path;

        return (
          <Pressable
            key={item.path}
            accessibilityLabel={t(item.title)}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            onPress={() => router.navigate(item.path)}
            style={styles.navItem}
          >
            <item.icon
              size={20}
              color={isActive ? "#2563eb" : "#999"}
              style={{ marginBottom: 4 }}
            />
            <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
              {t(item.title)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};
