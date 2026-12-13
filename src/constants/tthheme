
import "@/global.css";

import { Platform } from "react-native";

/**
 * Flamingo Design System
 *
 * Brand palette: Soft Berry Rose
 * Primary: #A94F70
 * Primary dark: #873D59
 * Light surfaces: #EBD3DD, #F6EAF0
 * Text: #29232A
 * Background: #FFFAFC
 * Border: #EEDFE6
 */

export const Colors = {
  light: {
    // Brand
    primary: "#A94F70",
    primaryDark: "#873D59",
    primaryLight: "#EBD3DD",
    primarySoft: "#F6EAF0",

    // Accent
    secondary: "#737373",
    secondaryLight: "#FBF4F7",

    // Status
    success: "#0D8C47",
    successLight: "#E8F7EF",

    warning: "#F4B942",
    warningLight: "#FFF6DF",

    error: "#D32F2F",
    errorLight: "#FDECEC",

    // Surfaces
    background: "#FFFAFC",
    backgroundElement: "#FFFFFF",
    backgroundSelected: "#F6EAF0",

    // Text
    text: "#29232A",
    textSecondary: "#737373",
    textMuted: "#888088",

    // Borders
    border: "#EEDFE6",

    // Base
    white: "#FFFFFF",
    black: "#000000",
  },

  dark: {
    // Brand
    primary: "#D58AA5",
    primaryDark: "#E6AFC2",
    primaryLight: "#573342",
    primarySoft: "#35232B",

    // Accent
    secondary: "#B8AEB5",
    secondaryLight: "#342A30",

    // Status
    success: "#34A853",
    successLight: "#173522",

    warning: "#F4B942",
    warningLight: "#3D321B",

    error: "#EF5350",
    errorLight: "#3D1C1C",

    // Surfaces
    background: "#121016",
    backgroundElement: "#1C1820",
    backgroundSelected: "#4A303A",

    // Text
    text: "#FFFFFF",
    textSecondary: "#C8C3CE",
    textMuted: "#A49AA3",

    // Borders
    border: "#342D3B",

    // Base
    white: "#FFFFFF",
    black: "#000000",
  },
} as const;

export type ThemeColor =
  keyof typeof Colors.light & keyof typeof Colors.dark;

/**
 * Flamingo typography
 */
export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },

  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },

  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

/**
 * Flamingo spacing scale
 */
export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

/**
 * Bottom tab safe-area/layout spacing
 */
export const BottomTabInset =
  Platform.select({
    ios: 50,
    android: 80,
  }) ?? 0;

/**
 * Maximum readable content width
 */
export const MaxContentWidth = 800;
