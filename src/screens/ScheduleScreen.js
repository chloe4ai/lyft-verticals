// SCHEDULE VERTICAL
// Book-ahead rides: confidence + control for riders, predictability for drivers.
// Demonstrates reliability guarantees, price-lock, recurring commutes, and a
// live (stateful) list of upcoming scheduled rides you can add to / cancel.
import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { Header } from '../components/Header';
import {
  Card,
  SectionLabel,
  Row,
  Pill,
  PrimaryButton,
  GhostButton,
  StatRow,
} from '../components/ui';
import { ConfirmSheet } from '../components/Sheet';
import { colors, radius, shadow } from '../theme';
import { SCHEDULED_SEED, fmt$ } from '../data';

const DATES = ['Today', 'Tomorrow', 'Fri', 'Sat'];
const TIMES = ['5:15 AM', '6:30 AM', '8:00 AM', '8:30 AM', '12:00 PM', '4:45 PM', '7:00 PM'];
const DAYS = ['M', 'T', 'W', 'Th', 'F', 'Sa', 'Su'];

export default function ScheduleScreen() {
  const [rides, setRides] = useState(SCHEDULED_SEED);
  const [date, setDate] = useState('Tomorrow');
  const [timeIdx, setTimeIdx] = useState(3);
  const [recurring, setRecurring] = useState(false);
  const [days, setDays] = useState(['M', 'T', 'W', 'Th', 'F']);
  const [confirm, setConfirm] = useState(false);

  const time = TIMES[timeIdx];
  const price = recurring ? 21 : 29;

  const toggleDay = (d) =>
    setDays((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));

  const book = () => {
    const newRide = {
      id: `s${Date.now()}`,
      title: recurring ? 'Recurring commute' : 'Scheduled ride',
      from: 'Home · Noe Valley',
      to: 'Salesforce Tower',
      date: recurring ? 'Weekdays' : date,
      time,
      price,
      rideType: 'Lyft',
      recurring: recurring ? days : null,
      locked: true,
    };
    setRides((prev) => [newRide, ...prev]);
    setConfirm(true);
  };

  const cancel = (id) => setRides((prev) => prev.filter((r) => r.id !== id));

  return (
    <View style={styles.screen}>
      <Header
        kicker="Scheduled rides"
        title="Plan ahead, ride on time"
        subtitle="Lock your price and a driver, days in advance"
      />

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* Reliability promise — the core value prop */}
        <Card style={{ backgroundColor: colors.greenSoft, borderWidth: 0 }}>
          <Row style={{ alignItems: 'flex-start' }}>
            <Text style={{ fontSize: 24, marginRight: 12 }}>🛡️</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.promiseTitle}>On-Time Pickup Promise</Text>
              <Text style={styles.promiseSub}>
                If your reserved driver is more than 10 min late, your ride’s on us — up to $50 in credit.
              </Text>
            </View>
          </Row>
        </Card>

        {/* Builder */}
        <SectionLabel style={{ marginTop: 22, marginLeft: 4 }}>New scheduled ride</SectionLabel>
        <Card>
          <View style={styles.routeBlock}>
            <Row style={{ marginBottom: 12 }}>
              <View style={[styles.dot, { backgroundColor: colors.green }]} />
              <Text style={styles.routeText}>Home · Noe Valley</Text>
            </Row>
            <View style={styles.routeLine} />
            <Row>
              <View style={[styles.dot, { backgroundColor: colors.pink }]} />
              <Text style={styles.routeText}>Salesforce Tower</Text>
            </Row>
          </View>

          <Text style={styles.fieldLabel}>Date</Text>
          <Row style={{ flexWrap: 'wrap', gap: 8 }}>
            {DATES.map((d) => (
              <Chip key={d} label={d} active={d === date && !recurring} disabled={recurring} onPress={() => setDate(d)} />
            ))}
          </Row>

          <Text style={styles.fieldLabel}>Pickup time</Text>
          <Row style={{ flexWrap: 'wrap', gap: 8 }}>
            {TIMES.map((t, i) => (
              <Chip key={t} label={t} active={i === timeIdx} onPress={() => setTimeIdx(i)} />
            ))}
          </Row>

          {/* Recurring commute */}
          <Pressable onPress={() => setRecurring((v) => !v)} style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleTitle}>Repeat as a commute</Text>
              <Text style={styles.toggleSub}>Same ride, same price, auto-booked each day</Text>
            </View>
            <View style={[styles.switch, recurring && styles.switchOn]}>
              <View style={[styles.knob, recurring && styles.knobOn]} />
            </View>
          </Pressable>

          {recurring && (
            <Row style={{ gap: 8, marginTop: 4 }}>
              {DAYS.map((d) => (
                <Pressable
                  key={d}
                  onPress={() => toggleDay(d)}
                  style={[styles.dayBtn, days.includes(d) && styles.dayBtnOn]}
                >
                  <Text style={[styles.dayText, days.includes(d) && styles.dayTextOn]}>{d}</Text>
                </Pressable>
              ))}
            </Row>
          )}
        </Card>

        <Card style={{ marginTop: 14, backgroundColor: '#FBF4FB' }}>
          <StatRow label="When" value={recurring ? `Weekdays · ${time}` : `${date} · ${time}`} icon="📅" />
          <StatRow label="Price lock" value={`${fmt$(price)} guaranteed`} valueColor={colors.green} icon="🔒" />
          <StatRow label="Driver match" value="2 hr before pickup" icon="🚗" last />
        </Card>

        <PrimaryButton label={`Schedule ride · ${fmt$(price)}`} onPress={book} style={{ marginTop: 16 }} />

        {/* Upcoming list */}
        <Row style={{ justifyContent: 'space-between', marginTop: 28, marginBottom: 4, marginLeft: 4 }}>
          <SectionLabel style={{ marginBottom: 0 }}>Upcoming ({rides.length})</SectionLabel>
          <Pill label="Price-locked" tone="green" icon="🔒" />
        </Row>

        {rides.map((r) => (
          <Card key={r.id} style={{ marginTop: 12 }}>
            <Row style={{ justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={styles.upTitle}>{r.title}</Text>
              <Text style={styles.upPrice}>{fmt$(r.price)}</Text>
            </Row>
            <Text style={styles.upRoute}>
              {r.from}  →  {r.to}
            </Text>
            <Row style={{ marginTop: 10, justifyContent: 'space-between' }}>
              <Row style={{ gap: 8, flexWrap: 'wrap', flex: 1 }}>
                <Pill label={`${r.date} · ${r.time}`} tone="neutral" icon="🕑" />
                {r.recurring ? <Pill label={r.recurring.join(' ')} tone="pink" icon="🔁" /> : null}
                {r.locked ? <Pill label="Locked" tone="green" icon="🔒" /> : null}
              </Row>
            </Row>
            <Row style={{ marginTop: 12, gap: 10 }}>
              <GhostButton label="Edit" onPress={() => {}} style={{ flex: 1 }} />
              <GhostButton label="Cancel" tone="red" onPress={() => cancel(r.id)} style={{ flex: 1 }} />
            </Row>
          </Card>
        ))}
        {rides.length === 0 && (
          <Card style={{ marginTop: 12, alignItems: 'center', paddingVertical: 28 }}>
            <Text style={{ fontSize: 30 }}>🗓️</Text>
            <Text style={{ marginTop: 8, color: colors.muted, fontWeight: '600' }}>
              No scheduled rides yet
            </Text>
          </Card>
        )}
        <View style={{ height: 24 }} />
      </ScrollView>

      <ConfirmSheet
        visible={confirm}
        onClose={() => setConfirm(false)}
        emoji="📅"
        title="Ride scheduled"
        subtitle={
          recurring
            ? `Booked for ${days.join(', ')} at ${time}. We’ll match a driver before each ride.`
            : `Booked for ${date} at ${time}. Your price is locked.`
        }
        rows={[
          { label: 'Pickup', value: recurring ? `Weekdays · ${time}` : `${date} · ${time}` },
          { label: 'Price', value: `${fmt$(price)} (locked)` },
          { label: 'Guarantee', value: 'On-Time Pickup Promise' },
        ]}
        cta="Done"
      />
    </View>
  );
}

function Chip({ label, active, onPress, disabled }) {
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      style={[styles.chip, active && styles.chipActive, disabled && { opacity: 0.4 }]}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.canvas },
  body: { padding: 16, paddingBottom: 40 },
  promiseTitle: { fontSize: 16, fontWeight: '800', color: '#0A6B38' },
  promiseSub: { fontSize: 13, color: '#0A6B38', opacity: 0.85, lineHeight: 19, marginTop: 3 },
  routeBlock: {
    backgroundColor: colors.canvas,
    borderRadius: radius.md,
    padding: 14,
    marginBottom: 16,
  },
  dot: { width: 11, height: 11, borderRadius: 6, marginRight: 12 },
  routeLine: { width: 2, height: 16, backgroundColor: colors.hairline, marginLeft: 4.5, marginVertical: 2 },
  routeText: { fontSize: 15, fontWeight: '700', color: colors.ink },
  fieldLabel: { fontSize: 13, fontWeight: '700', color: colors.muted, marginTop: 16, marginBottom: 10 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.pill,
    backgroundColor: colors.chip,
  },
  chipActive: { backgroundColor: colors.ink },
  chipText: { fontSize: 13, fontWeight: '700', color: colors.body },
  chipTextActive: { color: '#fff' },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 12,
  },
  toggleTitle: { fontSize: 15, fontWeight: '800', color: colors.ink },
  toggleSub: { fontSize: 12.5, color: colors.muted, marginTop: 2 },
  switch: {
    width: 50,
    height: 30,
    borderRadius: 16,
    backgroundColor: colors.hairline,
    padding: 3,
    justifyContent: 'center',
  },
  switchOn: { backgroundColor: colors.pink },
  knob: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#fff', ...shadow.card },
  knobOn: { alignSelf: 'flex-end' },
  dayBtn: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.chip,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayBtnOn: { backgroundColor: colors.pink },
  dayText: { fontSize: 12.5, fontWeight: '800', color: colors.body },
  dayTextOn: { color: '#fff' },
  upTitle: { fontSize: 16, fontWeight: '800', color: colors.ink },
  upPrice: { fontSize: 16, fontWeight: '800', color: colors.pink },
  upRoute: { fontSize: 13.5, color: colors.body, fontWeight: '600', lineHeight: 19 },
});
