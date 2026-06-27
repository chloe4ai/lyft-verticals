// Shared UI primitives used across all three verticals.
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius, type, shadow } from '../theme';

export function Card({ children, style, padded = true }) {
  return (
    <View style={[styles.card, padded && { padding: 16 }, style]}>{children}</View>
  );
}

export function SectionLabel({ children, style }) {
  return <Text style={[type.section, { textTransform: 'uppercase', marginBottom: 10 }, style]}>{children}</Text>;
}

export function Row({ children, style }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center' }, style]}>{children}</View>;
}

// Colored status / category chip.
export function Pill({ label, tone = 'neutral', icon }) {
  const map = {
    neutral: [colors.chip, colors.body],
    pink: ['#FCE3F1', colors.pink],
    green: [colors.greenSoft, colors.green],
    amber: [colors.amberSoft, colors.amber],
    red: [colors.redSoft, colors.red],
    blue: [colors.blueSoft, colors.blue],
  };
  const [bg, fg] = map[tone] || map.neutral;
  return (
    <View style={[styles.pill, { backgroundColor: bg }]}>
      {icon ? <Text style={{ fontSize: 11 }}>{icon} </Text> : null}
      <Text style={{ color: fg, fontWeight: '700', fontSize: 12 }}>{label}</Text>
    </View>
  );
}

// Primary CTA with brand gradient. Supports loading + disabled.
export function PrimaryButton({ label, onPress, loading, disabled, style }) {
  return (
    <Pressable
      onPress={disabled || loading ? undefined : onPress}
      style={({ pressed }) => [{ opacity: pressed || disabled ? 0.85 : 1 }, style]}
    >
      <LinearGradient
        colors={disabled ? ['#D7D9DF', '#C9CBD2'] : colors.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.primaryBtn}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.primaryLabel}>{label}</Text>
        )}
      </LinearGradient>
    </Pressable>
  );
}

export function GhostButton({ label, onPress, tone = 'pink', style }) {
  const fg = tone === 'red' ? colors.red : colors.pink;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.ghostBtn, { borderColor: fg, opacity: pressed ? 0.6 : 1 }, style]}
    >
      <Text style={{ color: fg, fontWeight: '700', fontSize: 15 }}>{label}</Text>
    </Pressable>
  );
}

// Segmented control (Pickup / Dropoff etc.)
export function Segmented({ options, value, onChange }) {
  return (
    <View style={styles.segment}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={[styles.segmentItem, active && styles.segmentItemActive]}
          >
            <Text style={[styles.segmentText, active && styles.segmentTextActive]}>
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

// Labeled key/value row used in detail cards.
export function StatRow({ label, value, valueColor, icon, last }) {
  return (
    <View style={[styles.statRow, !last && styles.statRowBorder]}>
      <Row>
        {icon ? <Text style={{ marginRight: 8, fontSize: 15 }}>{icon}</Text> : null}
        <Text style={{ color: colors.muted, fontSize: 14, fontWeight: '600' }}>{label}</Text>
      </Row>
      <Text style={{ color: valueColor || colors.ink, fontSize: 15, fontWeight: '700' }}>
        {value}
      </Text>
    </View>
  );
}

// Simple horizontal demand/intensity meter (0..1).
export function Meter({ value, tone = 'pink', height = 8 }) {
  const fill = Math.max(0.04, Math.min(1, value));
  const color =
    tone === 'auto' ? (value > 0.75 ? colors.red : value > 0.45 ? colors.amber : colors.green) : colors.pink;
  return (
    <View style={[styles.meterTrack, { height }]}>
      <View style={[styles.meterFill, { width: `${fill * 100}%`, backgroundColor: color, height }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    ...shadow.card,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  primaryBtn: {
    height: 54,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryLabel: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 0.2 },
  ghostBtn: {
    height: 50,
    borderRadius: radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segment: {
    flexDirection: 'row',
    backgroundColor: colors.chip,
    borderRadius: radius.pill,
    padding: 4,
  },
  segmentItem: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  segmentItemActive: {
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  segmentText: { color: colors.muted, fontWeight: '700', fontSize: 14 },
  segmentTextActive: { color: colors.ink },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  statRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.hairline },
  meterTrack: {
    backgroundColor: colors.chip,
    borderRadius: radius.pill,
    overflow: 'hidden',
    width: '100%',
  },
  meterFill: { borderRadius: radius.pill },
});
