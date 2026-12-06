import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import '../global.css';
import { Providers } from '../src/providers';
import { useSplash } from '../src/hooks/useSplash';
import { FirebaseProvider } from '../src/providers/FirebaseProvider';
import { ErrorBoundary } from '../src/components/common/ErrorBoundary';
import { GlobalLoadingBar } from '../src/components/common/TopLoadingBar';

export default function Layout() {
  useSplash();

  return (
    <Providers>
      <FirebaseProvider>
        <ErrorBoundary>
          <GlobalLoadingBar />
          <StatusBar style={'dark'} />
          <Stack screenOptions={{ headerShown: false, animation: 'fade' }} />
        </ErrorBoundary>
      </FirebaseProvider>
    </Providers>
  );
}
