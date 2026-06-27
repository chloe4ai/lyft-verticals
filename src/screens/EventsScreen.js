// RIDE & EVENTS VERTICAL
// Stadium / concert logistics: demand forecasting, designated staging zones,
// post-event egress timing, and reserved return rides with price-lock.
import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Header } from '../components/Header';
import {
  Card,
  SectionLabel,
  Row,
  Pill,
  PrimaryButton,
  StatRow,
  Meter,
} from '../components/ui';
import { ConfirmSheet } from '../components/Sheet';
import { colors, radius, shadow } from '../theme';
import { EVENTS, EGRESS_CURVE, fmt$ } from '../data';

export default function EventsScreen() {
  const [selected, setSelected] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const [reserved, setReserved] = useState(false);

  if (selected) {
    return (
      <EventDetail
        event={selected}
        reserved={reserved}
        onBack={() => setSelected(null)}
        onReserve={() => {
          setReserved(true);
          setConfirm(true);
        }}
        confirm={confirm}
        closeConfirm={() => setConfirm(false)}
      />
    );
  }

  return (
    <View style={styles.screen}>
      <Header
        kicker="Ride & Events"
        title="Get home from the big night"
        subtitle="Reserve ahead and skip the post-event surge scramble"
      />
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <SectionLabel style={{ marginLeft: 4 }}>Happening near you</SectionLabel>
        {EVENTS.map((e) => (
          <Pressable key={e.id} onPress={() => { setSelected(e); setReserved(false); }}>
            <Card padded={false} style={{ marginBottom: 14, overflow: 'hidden' }}>
              <LinearGradient
                colors={e.accent}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.eventBanner}
              >
                <Text style={{ fontSize: 40 }}>{e.emoji}</Text>
                <View style={styles.surgeBadge}>
                  <Text style={styles.surgeBadgeText}>{e.surge}× peak</Text>
                </View>
              </LinearGradient>
              <View style={{ padding: 16 }}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <Text style={styles.eventTitle}>{e.title}</Text>
                </Row>
                <Text style={styles.eventVenue}>
                  {e.venue} · {e.date} · {e.time}
                </Text>
                <Row style={{ marginTop: 12, justifyContent: 'space-between' }}>
                  <Row style={{ gap: 8 }}>
                    <Pill label={`${(e.attendance / 1000).toFixed(0)}k fans`} tone="neutral" icon="👥" />
                    <Pill
                      label={e.demand > 0.9 ? 'Very high demand' : 'High demand'}
                      tone={e.demand > 0.9 ? 'red' : 'amber'}
                      icon="📈"
                    />
                  </Row>
                  <Text style={styles.chevron}>›</Text>
                </Row>
              </View>
            </Card>
          </Pressable>
        ))}

        <Card style={{ backgroundColor: '#FBF4FB', marginTop: 2 }}>
          <Row style={{ alignItems: 'flex-start' }}>
            <Text style={{ fontSize: 22, marginRight: 10 }}>💡</Text>
            <Text style={styles.tip}>
              Reserve a return ride <Text style={{ fontWeight: '800' }}>before doors open</Text> to lock today’s
              price — post-event surge can hit 2–3× as everyone leaves at once.
            </Text>
          </Row>
        </Card>
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

function EventDetail({ event, onBack, onReserve, reserved, confirm, closeConfirm }) {
  const maxEgress = Math.max(...EGRESS_CURVE);
  const reservePrice = Math.round(28 * event.surge) - 0.01;
  const lockedPrice = 31.99; // pre-surge locked price

  return (
    <View style={styles.screen}>
      <LinearGradient colors={event.accent} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.detailHeader}>
        <SafeTop />
        <Pressable onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>‹ Events</Text>
        </Pressable>
        <Text style={{ fontSize: 46, marginTop: 8 }}>{event.emoji}</Text>
        <Text style={styles.detailTitle}>{event.title}</Text>
        <Text style={styles.detailVenue}>
          {event.venue} · {event.date} · {event.time}
        </Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* Egress forecast */}
        <Card style={{ marginTop: 4 }}>
          <Row style={{ justifyContent: 'space-between', marginBottom: 4 }}>
            <SectionLabel style={{ marginBottom: 0 }}>Post-event demand forecast</SectionLabel>
            <Pill label={`${event.surge}× peak`} tone="red" icon="⚡" />
          </Row>
          <Text style={styles.helper}>Predicted ride demand after the {event.ends} finish.</Text>
          {/* Pixel heights (not %) so bars render reliably on web + native */}
          <Row style={{ alignItems: 'flex-end', height: 96, marginTop: 16, gap: 6 }}>
            {EGRESS_CURVE.map((v, i) => {
              const peak = v === maxEgress;
              return (
                <View
                  key={i}
                  style={{
                    flex: 1,
                    height: Math.max(5, (v / maxEgress) * 96),
                    backgroundColor: peak ? colors.pink : '#F2C9E4',
                    borderRadius: 5,
                  }}
                />
              );
            })}
          </Row>
          <Row style={{ marginTop: 6, gap: 6 }}>
            {EGRESS_CURVE.map((v, i) => (
              <Text key={i} style={[styles.barLabel, { flex: 1, textAlign: 'center', marginTop: 0 }]}>
                +{i * 10}
              </Text>
            ))}
          </Row>
          <Text style={styles.axisLabel}>minutes after event ends</Text>
          <View style={styles.leaveByBox}>
            <Text style={styles.leaveByText}>
              🏃 Beat the rush — leave by <Text style={{ fontWeight: '800' }}>{event.leaveBy}</Text> to ride before
              peak surge.
            </Text>
          </View>
        </Card>

        {/* Staging / pickup zone */}
        <Card style={{ marginTop: 14 }}>
          <SectionLabel>Designated pickup zone</SectionLabel>
          <Row style={{ alignItems: 'flex-start' }}>
            <View style={styles.zoneIcon}>
              <Text style={{ fontSize: 24 }}>📍</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.zoneTitle}>{event.pickupZone}</Text>
              <Text style={styles.zoneSub}>
                A dedicated rideshare staging lot keeps drivers off congested exits — shorter waits, faster match.
              </Text>
            </View>
          </Row>
          <Row style={{ marginTop: 12, gap: 8 }}>
            <Pill label={`~${event.waitAfter} min wait at peak`} tone="amber" icon="⏱️" />
            <Pill label="Drivers pre-staged" tone="green" icon="🚗" />
          </Row>
        </Card>

        {/* Reserve return ride */}
        <Card style={{ marginTop: 14 }}>
          <SectionLabel>Reserve your return ride</SectionLabel>
          <View style={styles.priceCompare}>
            <View style={{ flex: 1 }}>
              <Text style={styles.priceCompareLabel}>Reserve now (locked)</Text>
              <Text style={styles.priceLocked}>{fmt$(lockedPrice)}</Text>
            </View>
            <View style={styles.vsLine} />
            <View style={{ flex: 1 }}>
              <Text style={styles.priceCompareLabel}>At peak surge</Text>
              <Text style={styles.priceSurge}>{fmt$(reservePrice)}</Text>
            </View>
          </View>
          <StatRow label="Pickup window" value={`${event.leaveBy} – ${event.ends.replace('~', '')}`} icon="🕑" />
          <StatRow label="Group ride" value="Split fare · up to 6" icon="👥" />
          <StatRow label="Price protection" value="Locked at today’s rate" valueColor={colors.green} icon="🔒" last />
        </Card>

        <PrimaryButton
          label={reserved ? 'Return ride reserved ✓' : `Reserve return · ${fmt$(lockedPrice)}`}
          onPress={onReserve}
          disabled={reserved}
          style={{ marginTop: 16 }}
        />
        <Text style={styles.fineprint}>
          We’ll notify you when it’s time to head to {event.pickupZone.split('—')[0].trim()}. Free cancellation
          anytime before pickup.
        </Text>
        <View style={{ height: 24 }} />
      </ScrollView>

      <ConfirmSheet
        visible={confirm}
        onClose={closeConfirm}
        emoji={event.emoji}
        title="Return ride reserved"
        subtitle={`Your price is locked at ${fmt$(lockedPrice)} — no surge, even when everyone leaves at once.`}
        rows={[
          { label: 'Event', value: event.title },
          { label: 'Pickup zone', value: event.pickupZone },
          { label: 'Leave by', value: event.leaveBy },
          { label: 'Locked price', value: fmt$(lockedPrice) },
        ]}
        cta="See you there"
      />
    </View>
  );
}

import { useSafeAreaInsets } from 'react-native-safe-area-context';
function SafeTop() {
  const insets = useSafeAreaInsets();
  return <View style={{ height: insets.top }} />;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.canvas },
  body: { padding: 16, paddingBottom: 40 },
  eventBanner: {
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
  },
  surgeBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  surgeBadgeText: { color: '#fff', fontWeight: '800', fontSize: 12 },
  eventTitle: { fontSize: 18, fontWeight: '800', color: colors.ink, flex: 1 },
  eventVenue: { fontSize: 13.5, color: colors.muted, fontWeight: '600', marginTop: 3 },
  chevron: { fontSize: 26, color: colors.muted, fontWeight: '300' },
  tip: { flex: 1, fontSize: 13.5, color: colors.body, lineHeight: 20, fontWeight: '500' },

  detailHeader: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
  },
  backBtn: { alignSelf: 'flex-start', paddingVertical: 6 },
  backText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  detailTitle: { color: '#fff', fontSize: 26, fontWeight: '800', letterSpacing: -0.5, marginTop: 6 },
  detailVenue: { color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: '600', marginTop: 4 },

  helper: { fontSize: 13, color: colors.muted, lineHeight: 19, marginTop: 2 },
  barLabel: { fontSize: 9, color: colors.muted, fontWeight: '700', marginTop: 5 },
  axisLabel: { fontSize: 11, color: colors.muted, textAlign: 'center', marginTop: 2, fontWeight: '600' },
  leaveByBox: { marginTop: 14, backgroundColor: '#FCE3F1', borderRadius: 12, padding: 11 },
  leaveByText: { fontSize: 13, color: colors.pinkDark, fontWeight: '600', lineHeight: 19 },

  zoneIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: '#FCE3F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoneTitle: { fontSize: 15, fontWeight: '800', color: colors.ink },
  zoneSub: { fontSize: 13, color: colors.muted, lineHeight: 19, marginTop: 4 },

  priceCompare: {
    flexDirection: 'row',
    backgroundColor: colors.canvas,
    borderRadius: radius.md,
    padding: 16,
    marginBottom: 6,
    alignItems: 'center',
  },
  priceCompareLabel: { fontSize: 12, color: colors.muted, fontWeight: '700' },
  priceLocked: { fontSize: 24, fontWeight: '800', color: colors.green, marginTop: 4 },
  priceSurge: { fontSize: 24, fontWeight: '800', color: colors.muted, marginTop: 4, textDecorationLine: 'line-through' },
  vsLine: { width: 1, height: 44, backgroundColor: colors.hairline, marginHorizontal: 16 },
  fineprint: { fontSize: 12, color: colors.muted, textAlign: 'center', marginTop: 12, lineHeight: 17 },
});
