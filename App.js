// Lyft Verticals — prototype
// Three distinct marketplaces, three tabs: Airport · Schedule · Ride & Events.
import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { colors, shadow } from './src/theme';
import AirportScreen from './src/screens/AirportScreen';
import ScheduleScreen from './src/screens/ScheduleScreen';
import EventsScreen from './src/screens/EventsScreen';

const TABS = [
  { key: 'airport', label: 'Airport', icon: '✈️', Screen: AirportScreen },
  { key: 'schedule', label: 'Schedule', icon: '📅', Screen: ScheduleScreen },
  { key: 'events', label: 'Ride & Events', icon: '🎟️', Screen: EventsScreen },
];

function Shell() {
  const [tab, setTab] = useState('airport');
  const insets = useSafeAreaInsets();
  const Active = TABS.find((t) => t.key === tab).Screen;

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <View style={{ flex: 1 }}>
        <Active />
      </View>

      <View style={[styles.tabBar, { paddingBottom: insets.bottom || 12 }]}>
        {TABS.map((t) => {
          const active = t.key === tab;
          return (
            <Pressable key={t.key} style={styles.tab} onPress={() => setTab(t.key)}>
              <View style={[styles.iconWrap, active && styles.iconWrapActive]}>
                <Text style={[styles.icon, { opacity: active ? 1 : 0.5 }]}>{t.icon}</Text>
              </View>
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{t.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Shell />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    paddingTop: 10,
    paddingHorizontal: 8,
    borderTopWidth: 1,
    borderTopColor: colors.hairline,
    ...shadow.float,
  },
  tab: { flex: 1, alignItems: 'center' },
  iconWrap: {
    width: 56,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: { backgroundColor: '#FCE3F1' },
  icon: { fontSize: 19 },
  tabLabel: { fontSize: 11, fontWeight: '700', color: colors.muted, marginTop: 3 },
  tabLabelActive: { color: colors.pink },
});
