import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  SourceSans3_400Regular,
  SourceSans3_500Medium,
  SourceSans3_600SemiBold,
  SourceSans3_700Bold,
} from '@expo-google-fonts/source-sans-3';

import { ThemeProvider, useTheme } from './src/design-system/themes/ThemeContext';
import { AppProvider, useApp } from './src/context/AppContext';
import { ConfirmDialog } from './src/design-system/components';
import RootNavigator from './src/navigation/RootNavigator';

// Keep the splash screen visible while we load assets
SplashScreen.preventAutoHideAsync().catch(() => {
  /* handle error */
});

function CartErrorDialog() {
  const { cartError, clearCartError } = useApp();
  return (
    <ConfirmDialog
      visible={!!cartError}
      title="Cart Not Updated"
      message={cartError}
      iconName="alert-circle-outline"
      iconVariant="danger"
      confirmAction={{ label: 'OK', variant: 'primary', onPress: clearCartError }}
      onDismiss={clearCartError}
    />
  );
}

/**
 * Keeps every screen above Android's bottom bar. The inner provider measures the space that is left,
 * so screens don't leave room for the bar twice.
 */
function AboveBottomBar({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  return (
    <SafeAreaProvider>
      <SafeAreaView
        edges={Platform.OS === 'android' ? ['bottom'] : []}
        style={{ flex: 1, backgroundColor: theme.colors.surface }}
      >
        <SafeAreaProvider>{children}</SafeAreaProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    SourceSans3_400Regular,
    SourceSans3_500Medium,
    SourceSans3_600SemiBold,
    SourceSans3_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => {
        /* handle error */
      });
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <ThemeProvider>
      <AppProvider>
        <StatusBar style="auto" />
        <AboveBottomBar>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </AboveBottomBar>
        <CartErrorDialog />
      </AppProvider>
    </ThemeProvider>
  );
}