// AIRPORT VERTICAL
// The defining touchpoint: flight-aware pickup, live marketplace conditions,
// designated pickup-zone guidance, and two-sided (rider + driver) signals.
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  Pressable,
} from 'react-native';
import { Header } from '../components/Header';
import {
  Card,
  SectionLabel,
  Row,
  Pill,
  PrimaryButton,
  Segmented,
  StatRow,
  Meter,
} from '../components/ui';
import { ConfirmSheet } from '../components/Sheet';
import { colors, radius, shadow } from '../theme';
import {
  AIRPORTS,
  AIRPORT_CONDITIONS,
  FLIGHTS,
  RIDE_TYPES,
  fmt$,
  priceFor,
} from '../data';

export default function AirportScreen() {
  const [airportIdx, setAirportIdx] = useState(0);
  const [mode, setMode] = useState('pickup');
  const [flightInput, setFlightInput] = useState('');
  const [flight, setFlight] = useState(null);
  const [ride, setRide] = useState('extra');
  const [confirm, setConfirm] = useState(false);

  const airport = AIRPORTS[airportIdx];
  const cond = AIRPORT_CONDITIONS[airport.code];

  const selectedRide = useMemo(() => RIDE_TYPES.find((r) => r.id === ride), [ride]);
  const price = priceFor(selectedRide.base, cond.surge);

  const trackFlight = () => {
    const key = flightInput.toUpperCase().replace(/\s/g, '');
    setFlight(FLIGHTS[key] || (key ? { unknown: true, raw: key } : null));
  };

  return (
    <View style={styles.screen}>
      <Header
        kicker="Airports"
        title="Airport pickups & dropoffs"
        subtitle={`${airport.name} (${airport.code})`}
        right={
          <Pressable onPress={() => setAirportIdx((i) => (i + 1) % AIRPORTS.length)} style={styles.airportBtn}>
            <Text style={styles.airportCode}>{airport.code}</Text>
            <Text style={styles.airportSwap}>switch ⇄</Text>
          </Pressable>
        }
      />

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <Segmented
          value={mode}
          onChange={setMode}
          options={[
            { value: 'pickup', label: 'Pick me up' },
            { value: 'dropoff', label: 'Drop me off' },
          ]}
        />

        {/* Live marketplace conditions — shows the operational/marketplace lens */}
        <Card style={{ marginTop: 16 }}>
          <Row style={{ justifyContent: 'space-between', marginBottom: 14 }}>
            <SectionLabel style={{ marginBottom: 0 }}>Live at {airport.code}</SectionLabel>
            <Pill
              label={cond.surge > 1 ? `${cond.surge}× surge` : 'No surge'}
              tone={cond.surge > 1.4 ? 'red' : cond.surge > 1 ? 'amber' : 'green'}
              icon={cond.surge > 1 ? '⚡' : '✓'}
            />
          </Row>
          <Row style={{ justifyContent: 'space-between' }}>
            <Metric big={`${cond.wait}m`} label="Avg wait" />
            <Metric big={`${cond.driversStaged}`} label="Drivers staged" />
            <Metric big={`${Math.round(cond.demand * 100)}%`} label="Demand" />
          </Row>
          <View style={{ marginTop: 14 }}>
            <Row style={{ justifyContent: 'space-between', marginBottom: 6 }}>
              <Text style={styles.demandLabel}>Demand vs. staged supply</Text>
              <Text style={styles.demandLabel}>{cond.demand > 0.7 ? 'Tight' : 'Balanced'}</Text>
            </Row>
            <Meter value={cond.demand} tone="auto" />
          </View>
        </Card>

        {/* Flight-aware pickup */}
        {mode === 'pickup' && (
          <Card style={{ marginTop: 14 }}>
            <SectionLabel>Sync to your flight</SectionLabel>
            <Text style={styles.helper}>
              We’ll watch your flight and release the driver at the right moment — no early-arrival fees.
            </Text>
            <Row style={{ marginTop: 12 }}>
              <View style={styles.inputWrap}>
                <Text style={{ fontSize: 16 }}>✈️</Text>
                <TextInput
                  value={flightInput}
                  onChangeText={setFlightInput}
                  placeholder="Flight no. — try UA328"
                  placeholderTextColor={colors.muted}
                  autoCapitalize="characters"
                  autoCorrect={false}
                  style={styles.input}
                  onSubmitEditing={trackFlight}
                  returnKeyType="search"
                />
              </View>
              <Pressable onPress={trackFlight} style={styles.trackBtn}>
                <Text style={styles.trackBtnText}>Track</Text>
              </Pressable>
            </Row>

            {flight && !flight.unknown && (
              <View style={styles.flightCard}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <Text style={styles.flightRoute}>
                    {flight.airline} · {flight.from} → {airport.code}
                  </Text>
                  <Pill
                    label={flight.status}
                    tone={flight.delayMin > 0 ? 'amber' : flight.status === 'Landing soon' ? 'blue' : 'green'}
                  />
                </Row>
                <Row style={{ marginTop: 10, justifyContent: 'space-between' }}>
                  <Metric small big={flight.eta} label="Lands" />
                  <Metric small big={flight.terminal} label="Terminal" />
                  <Metric small big={flight.gate} label="Gate" />
                  <Metric
                    small
                    big={flight.delayMin ? `+${flight.delayMin}m` : 'On sched'}
                    label="Delay"
                  />
                </Row>
                <View style={styles.syncNote}>
                  <Text style={styles.syncNoteText}>
                    🔄 Pickup auto-adjusted to <Text style={{ fontWeight: '800' }}>{flight.eta}</Text>. We’ll
                    re-dispatch if the gate changes.
                  </Text>
                </View>
              </View>
            )}
            {flight && flight.unknown && (
              <Text style={styles.notFound}>
                No live data for “{flight.raw}”. Try UA328, DL1492, or AS512.
              </Text>
            )}
          </Card>
        )}

        {/* Pickup-zone guidance */}
        <Card style={{ marginTop: 14 }}>
          <SectionLabel>{mode === 'pickup' ? 'Where to meet your driver' : 'Drop-off point'}</SectionLabel>
          <Row style={{ alignItems: 'flex-start' }}>
            <View style={styles.mapBlock}>
              <Text style={{ fontSize: 26 }}>🅿️</Text>
              <View style={styles.mapPin}>
                <Text style={{ color: '#fff', fontSize: 10, fontWeight: '800' }}>P3</Text>
              </View>
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.zoneTitle}>{cond.pickupZone}</Text>
              <Text style={styles.zoneSub}>
                {mode === 'pickup'
                  ? 'Follow “Rideshare” signs past baggage claim. ~6 min walk from most gates.'
                  : 'Curbside departures — driver will pull into the rideshare lane.'}
              </Text>
              <Row style={{ marginTop: 10 }}>
                <Pill label="Designated zone" tone="pink" icon="📍" />
                <View style={{ width: 8 }} />
                <Pill label="Step-by-step nav" tone="neutral" icon="🧭" />
              </Row>
            </View>
          </Row>
        </Card>

        {/* Ride selector */}
        <SectionLabel style={{ marginTop: 22, marginLeft: 4 }}>Choose a ride</SectionLabel>
        <Card padded={false} style={{ overflow: 'hidden' }}>
          {RIDE_TYPES.map((r, i) => {
            const active = r.id === ride;
            return (
              <Pressable
                key={r.id}
                onPress={() => setRide(r.id)}
                style={[
                  styles.rideRow,
                  i < RIDE_TYPES.length - 1 && styles.rideRowBorder,
                  active && styles.rideRowActive,
                ]}
              >
                <Text style={{ fontSize: 26, marginRight: 12 }}>{r.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Row>
                    <Text style={styles.rideName}>{r.name}</Text>
                    {r.tag ? (
                      <View style={styles.rideTag}>
                        <Text style={styles.rideTagText}>{r.tag}</Text>
                      </View>
                    ) : null}
                  </Row>
                  <Text style={styles.rideMeta}>
                    {r.seats} seats · {r.eta} min away
                  </Text>
                </View>
                <Text style={[styles.ridePrice, active && { color: colors.pink }]}>
                  {fmt$(priceFor(r.base, cond.surge))}
                </Text>
              </Pressable>
            );
          })}
        </Card>

        <Card style={{ marginTop: 14, backgroundColor: '#FBF4FB' }}>
          <StatRow label="Pickup zone" value={`${airport.code} · ${cond.pickupZone.split('—')[0].trim()}`} icon="📍" />
          <StatRow label="Driver ETA" value={`${selectedRide.eta} min`} icon="⏱️" />
          <StatRow
            label="Price"
            value={`${fmt$(price)}${cond.surge > 1 ? `  (${cond.surge}×)` : ''}`}
            valueColor={colors.pink}
            icon="💵"
            last
          />
        </Card>

        <PrimaryButton
          label={mode === 'pickup' ? `Reserve pickup · ${fmt$(price)}` : `Book drop-off · ${fmt$(price)}`}
          onPress={() => setConfirm(true)}
          style={{ marginTop: 16 }}
        />
        <Text style={styles.fineprint}>
          Reserved rides hold a driver for you. Free cancellation up to 60 min before pickup.
        </Text>
      </ScrollView>

      <ConfirmSheet
        visible={confirm}
        onClose={() => setConfirm(false)}
        emoji={mode === 'pickup' ? '✈️' : '🛫'}
        title={mode === 'pickup' ? 'Pickup reserved' : 'Drop-off booked'}
        subtitle={
          flight && !flight.unknown
            ? `We’re tracking ${flightInput.toUpperCase()} and will dispatch for a ${flight.eta} landing.`
            : `A driver will meet you at ${airport.code}.`
        }
        rows={[
          { label: 'Airport', value: `${airport.name} (${airport.code})` },
          { label: 'Ride', value: selectedRide.name },
          { label: 'Pickup zone', value: cond.pickupZone },
          { label: 'Price', value: `${fmt$(price)}${cond.surge > 1 ? ` · ${cond.surge}× surge` : ''}` },
        ]}
        cta="Got it"
      />
    </View>
  );
}

function Metric({ big, label, small }) {
  return (
    <View style={{ alignItems: small ? 'center' : 'flex-start' }}>
      <Text style={[styles.metricBig, small && { fontSize: 16 }]}>{big}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.canvas },
  body: { padding: 16, paddingBottom: 40 },
  airportBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
  },
  airportCode: { color: '#fff', fontWeight: '800', fontSize: 18, letterSpacing: 0.5 },
  airportSwap: { color: 'rgba(255,255,255,0.85)', fontSize: 10, fontWeight: '700', marginTop: 1 },
  metricBig: { fontSize: 22, fontWeight: '800', color: colors.ink, letterSpacing: -0.5 },
  metricLabel: { fontSize: 12, fontWeight: '600', color: colors.muted, marginTop: 2 },
  demandLabel: { fontSize: 12, fontWeight: '700', color: colors.muted },
  helper: { fontSize: 13, color: colors.muted, lineHeight: 19, marginTop: -2 },
  inputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.canvas,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    height: 50,
  },
  input: { flex: 1, marginLeft: 8, fontSize: 16, fontWeight: '700', color: colors.ink, letterSpacing: 1 },
  trackBtn: {
    marginLeft: 10,
    backgroundColor: colors.ink,
    height: 50,
    paddingHorizontal: 18,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  flightCard: {
    marginTop: 14,
    backgroundColor: colors.canvas,
    borderRadius: radius.md,
    padding: 14,
  },
  flightRoute: { fontSize: 14, fontWeight: '800', color: colors.ink },
  syncNote: {
    marginTop: 12,
    backgroundColor: '#FCE3F1',
    borderRadius: 12,
    padding: 10,
  },
  syncNoteText: { fontSize: 12.5, color: colors.pinkDark, fontWeight: '600', lineHeight: 18 },
  notFound: { marginTop: 12, fontSize: 13, color: colors.amber, fontWeight: '600' },
  mapBlock: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: '#EAF7EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapPin: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    backgroundColor: colors.pink,
    borderRadius: 8,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  zoneTitle: { fontSize: 15, fontWeight: '800', color: colors.ink },
  zoneSub: { fontSize: 13, color: colors.muted, lineHeight: 19, marginTop: 4 },
  rideRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  rideRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.hairline },
  rideRowActive: { backgroundColor: '#FCF3F9' },
  rideName: { fontSize: 16, fontWeight: '800', color: colors.ink },
  rideTag: {
    marginLeft: 8,
    backgroundColor: colors.chip,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  rideTagText: { fontSize: 10, fontWeight: '800', color: colors.body, textTransform: 'uppercase' },
  rideMeta: { fontSize: 13, color: colors.muted, marginTop: 2, fontWeight: '500' },
  ridePrice: { fontSize: 16, fontWeight: '800', color: colors.ink },
  fineprint: { fontSize: 12, color: colors.muted, textAlign: 'center', marginTop: 12, lineHeight: 17 },
});
