import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../constants/colors";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: "#9CA3AF",
        tabBarStyle: { height: 62, paddingBottom: 10, paddingTop: 6 },
        tabBarIcon: ({ color, size }) => {
          const map: Record<string, keyof typeof Ionicons.glyphMap> = {
            doctor: "home-outline",
            travel: "compass-outline",
            messages: "chatbubbles-outline",
          };
          return <Ionicons name={map[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="doctor" options={{ title: "Home" }} />
      <Tabs.Screen name="travel" options={{ title: "Explore" }} />
      <Tabs.Screen name="messages" options={{ title: "Chat" }} />
    </Tabs>
  );
}