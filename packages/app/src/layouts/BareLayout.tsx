import { StyleSheet, View } from "react-native";
import type { LayoutComponent } from "@repo/config";

export const BareLayout: LayoutComponent = ({ children }) => (
  <View style={styles.container}>{children}</View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
