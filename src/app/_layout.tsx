import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { initializeDatabase } from "@/database";
import { ActivityIndicator, Text, View } from "react-native";

export default function RootLayout() {
  const [isReady, setIsReady] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initializeDatabase()
    .then(() => setIsReady(true))
    .catch((err: unknown) => {
      setError(err instanceof Error ? err.message : 'Unable to initialize database.');
    });
  }, []);

  if(error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
        <Text style={{ fontSize: 18, fontWeight: '600' }}>
          Database initialization failed
        </Text>
        <Text style={{ marginTop: 8, color: '#737373' }}>
          {error}
        </Text>
      </View>
    );
  }

  if(!isReady) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return(
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#ffffff' } }} />
  );
}
