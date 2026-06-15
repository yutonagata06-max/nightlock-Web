// NightLock theme tokens — navy base (deep navy #0E1420)
// Centralized so components reference tokens, never raw hex inline.
window.NL = {
  color: {
    bgBase:     '#0E1420', // deep navy — screen background
    bgSurface:  '#161E2C', // card / sheet (navy charcoal)
    bgElevated: '#1E2838', // modal / floating surface
    accentNavy: '#27374D', // selected underlay / muted navy
    hairline:   '#26303F', // ultra-thin divider (depth instead of shadow)
    textPrimary:   '#E9E6DE', // warm off-white
    textSecondary: '#9CA6B5', // supportive text (navy-cooled)
    textTertiary:  '#646E7E', // placeholder / disabled
    amber:  '#D6A35C', // primary CTA / active (soft amber)
    amberSoft: 'rgba(214,163,92,0.14)',
    green:  '#7FA98C', // affirmation / "you showed up"
    greenSoft: 'rgba(127,169,140,0.14)',
    danger: '#C08071', // destructive only (desaturated terracotta)
  },
  // type scale is shallow on purpose: 28 / 22 / 17 / 15 / 13
  fs: { xl: 28, lg: 22, md: 17, sm: 15, xs: 13 },
  jp: '"Noto Sans JP", system-ui, sans-serif',
  latin: '"Inter", system-ui, sans-serif',
  // motion: 300–450ms ease-out, fade + small translate, no bounce
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
  radius: { card: 16, control: 14, chip: 12 },
};
