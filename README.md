# Lyft Verticals — Functional Prototype

### ▶︎ Live demo: **https://chloe4ai.github.io/lyft-verticals/**

*(Opens in any browser, on any device. Built with Expo / React Native — the same
code also runs as a native iOS app via Expo Go.)*

![Demo walkthrough](./demo.gif)

A working iOS app (Expo / React Native) built to demonstrate product understanding
for the **Group Product Manager, Verticals** role. It models Lyft's three strategic
marketplaces as three distinct tabs, each with its own dynamics:

| Tab | Vertical | The core problem it solves |
|-----|----------|----------------------------|
| ✈️ **Airport** | Airports | High-stakes, high-variability pickups. Flight timing, surge, and "where do I even meet my driver?" |
| 📅 **Schedule** | Scheduled rides | Rider confidence + control; driver predictability. Book ahead, lock the price, never miss a flight or meeting. |
| 🎟️ **Ride & Events** | Events | Thousands of people leaving at once. Demand forecasting, staging zones, and beating the post-event surge. |

> Built as a true native iOS app (native components, not a webview), runnable today
> on an iPhone via Expo Go — no Xcode required.

---

## How to run it

**On your iPhone (fastest — ~1 min):**
1. Install **Expo Go** from the App Store.
2. In this folder, run:
   ```bash
   npx expo start
   ```
3. Scan the QR code in the terminal with your iPhone Camera. The app opens in Expo Go.

**In the iOS Simulator** (requires Xcode installed):
```bash
npx expo start --ios
```

---

## Why these three are separate marketplaces

The thesis of the prototype: **airports, scheduled rides, and events look like "rides"
but behave like three different businesses.** Each tab is therefore its own surface
with its own primitives, not a reskin of a generic booking flow.

### ✈️ Airport — *the defining touchpoint*
The JD calls airports "high-stakes, high-complexity, and critical to both rider trust
and driver earnings." The screen makes that complexity legible:

- **Flight-aware pickup** — enter a flight number (`UA328`, `DL1492`, `AS512`) and the
  app pulls status, terminal, gate, and delay, then auto-adjusts the pickup time. This
  directly attacks the #1 airport failure mode: rider and driver mistimed.
- **Live marketplace conditions** — avg wait, **drivers staged**, demand %, and a
  demand-vs-supply meter with surge. This is the two-sided / operational lens the role
  owns: the rider sees price, but the underlying story is matching supply to a spiky,
  flight-driven demand curve.
- **Designated pickup-zone guidance** — the real-world "I can't find my driver" problem,
  solved with terminal-specific zones and step-by-step nav.
- Switch airports (SFO / OAK / SJC) to see conditions change per market.

### 📅 Schedule — *confidence for riders, predictability for drivers*
- **On-Time Pickup Promise** — a concrete reliability guarantee (credit if the driver is
  late). Reliability is the product here, not a feature.
- **Price-lock** and **driver-match timing** surfaced explicitly.
- **Recurring commutes** — repeat a ride on selected weekdays. This is the supply-side
  win: predictable, plannable demand that drivers can build a shift around.
- Booking is **stateful** — new rides appear in "Upcoming," and you can cancel them.

### 🎟️ Ride & Events — *precision logistics at scale*
- **Post-event demand forecast** — a bar chart of the egress curve (minutes after the
  event ends) with a "leave by" recommendation to beat peak surge. This is demand
  forecasting made tangible to the rider.
- **Designated staging zones** — keeps drivers off congested exits for faster matches.
- **Reserve-ahead with price-lock** — book your return *before doors open* and lock the
  pre-surge price; the screen shows locked-vs-surge side by side.
- Tap any event (Warriors, concert, Giants) to drill into its logistics.

---

## How it maps to the role

- **Owns rider *and* driver experience** — every tab surfaces a supply-side signal
  (drivers staged, recurring predictability, pre-staged event drivers), not just the
  rider flow.
- **Marketplace dynamics** — surge, demand/supply balance, and forecasting are first-class.
- **Distinct vertical dynamics** — the three tabs deliberately don't share a layout beyond
  the design system, reflecting that they're different marketplaces.
- **End-to-end thinking** — each flow goes from intent → live conditions → choice →
  confirmation.

---

## Tech & structure

Expo SDK 56 · React Native 0.85 · plain JS (no extra navigation lib — a custom tab bar
keeps the prototype dependency-light and fully controllable).

```
App.js                      # Tab shell (Airport · Schedule · Ride & Events)
src/
  theme.js                  # Design tokens (Lyft pink→violet, type, spacing)
  data.js                   # Mock marketplace data + helpers (surge, pricing)
  components/
    ui.js                   # Card, Pill, Segmented, Meter, buttons, StatRow
    Header.js               # Gradient screen header
    Sheet.js                # Booking-confirmation bottom sheet
  screens/
    AirportScreen.js
    ScheduleScreen.js
    EventsScreen.js
```

All data is mocked in `src/data.js` so flows are fully interactive offline. The flight
tracker, surge, prices, and forecasts are illustrative but modeled to feel real.
