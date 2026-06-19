# expo-router — white flash behind screens on iOS interactive swipe-back (New Architecture)

Minimal reproduction for a white background that flashes **behind** the screens during the iOS
interactive back-swipe gesture, on the New Architecture.

The thing that makes this easy to misdiagnose: the flash is white in **both light and dark mode**.
If it were the usual `systemBackground`/appearance issue it would be black in dark mode, not white.
So it isn't the screen content and it isn't theme-related — it's the container *behind* the screens.

## Environment

- `expo`: 56.0.12
- `expo-router`: 56.2.11
- `react-native`: 0.85.3
- `react`: 19.2.3
- `react-native-screens`: 4.25.2
- New Architecture (Fabric): enabled
- Platform: iOS

## Steps to reproduce

```bash
npm install
npx expo run:ios   # dev build, New Architecture on
```

1. The app opens on **Home** (dark `#101028` background).
2. Tap **Go to detail →** to push the Detail screen.
3. Swipe back **slowly** from the left edge and watch the area behind the sliding screen.

This repro forces `DarkTheme` and gives every screen a solid dark background, so the white is
unmistakable — it cannot be coming from the app's own views.

### Expected

The background behind the screens stays the app/theme background (dark) throughout the transition.

### Actual

A **white** rectangle flashes behind the screens during the interactive pop — in both light and
dark mode.

## Root cause

The white surface is the native `UINavigationController`'s `view`. `react-native-screens` never
sets its `backgroundColor`, so iOS paints it with the system default during the interactive
transition.

`react-native-screens` already exposes the fix — expo-router just isn't using it:

- `ScreenStack` accepts a `nativeContainerStyle` prop and forwards
  `nativeContainerStyle.backgroundColor` down to `_controller.view.backgroundColor` natively
  (`RNSScreenStack.mm`).
- But expo-router's `NativeStackView` renders it as plain `<ScreenStack style={styles.container}>`
  and never passes `nativeContainerStyle`, even though it already has the theme available via
  `useTheme()`. So the container background stays unset.

### How to confirm it's the container, not the screen

Add `contentStyle: { backgroundColor: 'red' }` to the Stack's `screenOptions`. The screens turn
red as expected, but the white **still** flashes behind the red cards during the swipe — proving
the leaking surface is the container behind the screens, not the screen content.

## The fix

One line in expo-router's `NativeStackView` — forward the theme background to the native
container. No native rebuild needed, since the native side already supports the prop:

```diff
- <ScreenStack style={styles.container}>
+ <ScreenStack
+   style={styles.container}
+   nativeContainerStyle={{ backgroundColor: colors.background }}
+ >
```

with `const { colors } = useTheme();` (already used in that file).

### Workaround until it's fixed upstream

`patch-package` / `bun patch` on `expo-router`, against the built file
`build/react-navigation/native-stack/views/NativeStackView.native.js`:

```diff
 function NativeStackView({ state, navigation, descriptors, describe }) {
+    const { colors } = (0, native_1.useTheme)();
     const { setNextDismissedKey } = (0, useDismissedRouteError_1.useDismissedRouteError)(state);
@@
-    ...(0, jsx_runtime_1.jsx)(react_native_screens_1.ScreenStack, { style: styles.container, children: ...
+    ...(0, jsx_runtime_1.jsx)(react_native_screens_1.ScreenStack, { style: styles.container, nativeContainerStyle: { backgroundColor: colors.background }, children: ...
```

This removes the flash completely, in both themes. A PR with the proper fix is on the way.

## Related

- expo/expo#47081 — earlier report (auto-closed for lacking a standalone repro; this project is that repo)
- expo/expo#42545 — same symptom reported on SDK 54
- software-mansion/react-native-screens#3758 — the underlying `_controller.view.backgroundColor` default
