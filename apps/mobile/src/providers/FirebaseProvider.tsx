import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import Constants from 'expo-constants';
// @ts-expect-error — getReactNativePersistence есть в рантайме, но не в типах Firebase v12
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { type FirebaseConfig, initFirebase } from '@fintrack-pro/shared/lib';
import { useAuthSync } from '@fintrack-pro/features/auth';

interface FirebaseProviderProps {
  children: React.ReactNode;
}

export function FirebaseProvider({ children }: FirebaseProviderProps) {
  const [initialized, setInitialized] = useState(false);
  const [error, setErrorState] = useState<string | null>(null);

  useEffect(() => {
    async function init() {
      try {
        const configString = Constants.expoConfig?.extra?.FIREBASE_CONFIG;

        if (!configString) {
          throw new Error('[FirebaseProvider] init: Missing configString');
        }

        const config: FirebaseConfig = JSON.parse(configString);

        await initFirebase(config, {
          customInitializer: async app => {
            return initializeAuth(app, {
              persistence: getReactNativePersistence(AsyncStorage),
            });
          },
        });

        setInitialized(true);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed';
        setErrorState(message);
        console.error('[FirebaseProvider] init', err);
      }
    }

    init().then();
  }, []);

  useAuthSync(initialized && !error);

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ color: 'red', fontSize: 16, textAlign: 'center' }}>{error}</Text>
      </View>
    );
  }

  if (!initialized) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size={'large'} color={'#7e8772'} />
      </View>
    );
  }

  return <>{children}</>;
}
