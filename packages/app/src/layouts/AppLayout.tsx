import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useAppRouter } from "@repo/config";
import type { LayoutComponent } from "@repo/config";
import { House, Menu, Package, Scroll, Users } from "lucide-react-native";

const styles = StyleSheet.create({
  container: {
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
  },
});

const NavItems = [
  {
    title: "Dashboard",
    icon: House,
  },
  {
    title: "Customers",
    icon: Users,
  },
  {
    title: "Products",
    icon: Package,
  },
  {
    title: "Orders",
    icon: Scroll,
  },
  {
    title: "Settings",
    icon: Menu,
  },
];

export const AppLayout: LayoutComponent = ({ children }) => {
  const router = useAppRouter();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <ScrollView style={styles.pageContent}>{children}</ScrollView>
      <View style={styles.bottomNavbar}>
        {NavItems.map((item, i) => (
          <Pressable
            key={i}
            accessibilityLabel={t(item.title)}
            accessibilityRole="button"
            onPress={() => router.navigate("/")}
            style={styles.navItem}
          >
            <item.icon size={24} color="#999" style={{ marginBottom: 4 }} />
          </Pressable>
        ))}
      </View>
    </View>
  );
};
