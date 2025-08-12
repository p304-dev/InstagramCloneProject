import { tokenCache } from '@/cache';
import InitialLayout from '@/components/initialLayout';
import { ClerkLoaded, ClerkProvider } from '@clerk/clerk-expo';
import React from 'react';
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!

if (!publishableKey) {
  throw new Error
  ("EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY is not set");
}

  

export default function RootLayout() {
  return (
  <ClerkProvider tokenCache={tokenCache} publishableKey={publishableKey}>
    <ClerkLoaded>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: "black" }}>
          <InitialLayout/>
        </SafeAreaView>
      </SafeAreaProvider>
    </ClerkLoaded>
  </ClerkProvider>
  );
}
