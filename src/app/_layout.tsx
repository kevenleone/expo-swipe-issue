import { DarkTheme, Stack, ThemeProvider } from "expo-router";

// Forced dark theme so the white flash behind screens is unmistakable.
// No fix is applied here on purpose — this layout reproduces the bug.
export default function RootLayout() {
  return (
    <ThemeProvider value={DarkTheme}>
      <Stack />
    </ThemeProvider>
  );
}
