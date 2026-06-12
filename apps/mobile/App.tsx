// import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { AppI18nProvider } from '@repo/config';
import { AppShell, appI18nConfig, routes } from '@repo/app';
import { NativeRouter } from './src/router/NativeRouter';

const remoteConfigUrl = undefined;
const remoteConfigVersion = undefined;

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const insets = useSafeAreaInsets();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      backgroundColor: 'orange',
    },
  });

  return (
    <View style={styles.container}>
      <AppI18nProvider
        {...appI18nConfig}
        manifestUrl={remoteConfigUrl}
        manifestVersion={remoteConfigVersion}
      >
        <NativeRouter routes={routes} Shell={AppShell} />
      </AppI18nProvider>
    </View>
  );
}

export default App;
