// Bottom-sheet modal used for booking confirmations across verticals.
import React from 'react';
import { View, Text, Modal, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, shadow } from '../theme';
import { PrimaryButton } from './ui';

export function ConfirmSheet({ visible, onClose, emoji, title, subtitle, rows = [], cta = 'Done' }) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}>
        <View style={styles.grabber} />
        <View style={styles.badge}>
          <Text style={{ fontSize: 34 }}>{emoji}</Text>
        </View>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}

        {rows.length > 0 && (
          <View style={styles.rows}>
            {rows.map((r, i) => (
              <View
                key={i}
                style={[styles.row, i < rows.length - 1 && styles.rowBorder]}
              >
                <Text style={styles.rowLabel}>{r.label}</Text>
                <Text style={styles.rowValue}>{r.value}</Text>
              </View>
            ))}
          </View>
        )}

        <PrimaryButton label={cta} onPress={onClose} style={{ marginTop: 18 }} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(10,10,20,0.45)' },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 10,
    ...shadow.float,
  },
  grabber: {
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.hairline,
    alignSelf: 'center',
    marginBottom: 16,
  },
  badge: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: '#FCE3F1',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 14,
  },
  title: { fontSize: 22, fontWeight: '800', color: colors.ink, textAlign: 'center', letterSpacing: -0.3 },
  subtitle: { fontSize: 14, fontWeight: '500', color: colors.muted, textAlign: 'center', marginTop: 6, lineHeight: 20 },
  rows: {
    marginTop: 18,
    backgroundColor: colors.canvas,
    borderRadius: radius.md,
    paddingHorizontal: 14,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 13 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.hairline },
  rowLabel: { color: colors.muted, fontSize: 14, fontWeight: '600' },
  rowValue: { color: colors.ink, fontSize: 14, fontWeight: '700' },
});
