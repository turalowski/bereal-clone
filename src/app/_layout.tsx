import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerStyle: {
          backgroundColor: 'cornflowerblue'
        }
      }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  )
}
