import "@/global.css";

import { Platform } from "react-native";

/**
 * Flamingo Design System
 *
 * This file contains semantic theme colors, typography,
 * spacing and shared layout constants.
 *
 * Brand reference: Flamingo Rentals Project Handover Guide
 * - Primary pink: #B60152
 * - Interaction pink: #C40032
 * - Light pink surfaces: #F8DCE8, #FFF6F9 and #FCEBF2
 * - Charcoal text: #29232A
 * - Page background: #FFF9FB
 * - Border: #F0E3E9
 * - Secondary grey: #737373
 * - Green, amber and red are reserved for status indicators.
 */

export const Colors = {
  light: {
    // -------------------------------------------------------
    // Brand
    // -------------------------------------------------------

    primary: "#B60152",
    primaryDark: "#C40032",
    primaryLight: "#F8DCE8",
    primarySoft: "#FCEBF2",

    // -------------------------------------------------------
    // Accent
    // -------------------------------------------------------

    secondary: "#737373",
    secondaryLight: "#FFF6F9",

    // -------------------------------------------------------
    // Status
    // -------------------------------------------------------

    success: "#0D8C47",
    successLight: "#E8F7EF",

    warning: "#F4B942",
    warningLight: "#FFF6DF",

    error: "#D32F2F",
    errorLight: "#FDECEC",

    // -------------------------------------------------------
    // Surfaces
    // -------------------------------------------------------

    background: "#FFF9FB",
    backgroundElement: "#FFFFFF",
    backgroundSelected: "#FCEBF2",

    // -------------------------------------------------------
    // Text
    // -------------------------------------------------------

    text: "#29232A",
    textSecondary: "#737373",
    textMuted: "#737373",

    // -------------------------------------------------------
    // Borders
    // -------------------------------------------------------

    border: "#F0E3E9",

    // -------------------------------------------------------
    // Base
    // -------------------------------------------------------

    white: "#FFFFFF",
    black: "#000000",
  },

  dark: {
    // -------------------------------------------------------
    // Brand
    // -------------------------------------------------------

    primary: "#B60152",
    primaryDark: "#C40032",
    primaryLight: "#F8DCE8",
    primarySoft: "#3A202D",

    // -------------------------------------------------------
    // Accent
    // -------------------------------------------------------

    secondary: "#737373",
    secondaryLight: "#342B30",

    // -------------------------------------------------------
    // Status
    // -------------------------------------------------------

    success: "#34A853",
    successLight: "#173522",

    warning: "#F4B942",
    warningLight: "#3D321B",

    error: "#EF5350",
    errorLight: "#3D1C1C",

    // -------------------------------------------------------
    // Surfaces
    // -------------------------------------------------------

    background: "#121016",
    backgroundElement: "#1C1820",
    backgroundSelected: "#4A1731",

    // -------------------------------------------------------
    // Text
    // -------------------------------------------------------

    text: "#FFFFFF",
    textSecondary: "#C8C3CE",
    textMuted: "#737373",

    // -------------------------------------------------------
    // Borders
    // -------------------------------------------------------

    border: "#342D3B",

    // -------------------------------------------------------
    // Base
    // -------------------------------------------------------

    white: "#FFFFFF",
    black: "#000000",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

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
