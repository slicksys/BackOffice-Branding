export interface BrandColorPreset {
  id: string;
  name: string;
  description: string;
  badgeBg: string;
  badgeRing: string;
  badgeRingWidth: number;
  headphonesColor: string;
  pawColor: string;
  wordmarkColor: string;
  taglineColor: string;
  canvasBg: string;
  useGradient?: boolean;
  gradientStart?: string;
  gradientEnd?: string;
  isDark?: boolean;
}

export interface LogoCustomization {
  presetId: string;
  badgeBg: string;
  badgeRing: string;
  badgeRingWidth: number;
  headphonesColor: string;
  pawColor: string;
  wordmarkColor: string;
  taglineColor: string;
  canvasBg: string;
  showBadge: boolean;
  showTagline: boolean;
  useGradient: boolean;
  gradientStart: string;
  gradientEnd: string;
  gradientAngle: number;
  headphonesPawSeparateColor: boolean;
  layoutVariant: 'stacked-badge' | 'transparent-emblem' | 'horizontal-lockup' | 'icon-only' | 'wordmark-only';
}

export interface VectorPaths {
  headphones: string;
  toes: Array<{ id: string; d: string }>;
  centerPad: string;
  allPaw: string;
  letters: {
    p: string;
    a: string;
    w: string;
    d: string;
    i: string;
    o: string;
  };
  wordmarkAll: string;
}
