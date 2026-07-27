import React from "react";
import { Tabs } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { rfColors } from "@/constants/routeforgeTheme";
import { HapticTab } from "@/components/haptic-tab";

type TabIconName =
  | "home-variant"
  | "calendar-month-outline"
  | "email-outline"
  | "account-circle-outline";

function TabIcon({ color, name }: { color: string; name: TabIconName }) {
  return <MaterialCommunityIcons color={color} name={name} size={24} />;
}

export default function TabLayout() {
  return (
    <Tabs
      initialRouteName="home"
      screenOptions={{
        tabBarActiveTintColor: rfColors.primary,
        tabBarInactiveTintColor: rfColors.textMuted,
        tabBarStyle: {
          minHeight: 72,
          borderTopColor: rfColors.border,
          backgroundColor: rfColors.background,
          paddingTop: 8,
          paddingBottom: 10,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
        },
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen name="index" options={{ href: null }} />
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name="home-variant" />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: "History",
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name="calendar-month-outline" />
          ),
        }}
      />
      <Tabs.Screen name="report" options={{ href: null }} />
      <Tabs.Screen
        name="mailbox"
        options={{
          title: "Post",
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name="email-outline" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <TabIcon color={color} name="account-circle-outline" />
          ),
        }}
      />
    </Tabs>
  );
}
