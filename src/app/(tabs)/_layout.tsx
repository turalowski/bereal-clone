
import { Stack, Tabs } from "expo-router";
import { } from 'react-native-'

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color, size }) => <IonIcons /> }} />
      <Tabs.Screen name="about" options={{ title: "About" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  )
}
