// Design tokens for SafeSafar, taken from DESIGN.md (Atlassian Design
// System, adapted for this app). Components read from here and nowhere
// else: no hard-coded hex or sizes in components, so a rebrand is one
// file, not a search through every screen.

// The system font is the default in React Native, so no fontFamily is
// set anywhere: SF Pro on iOS, Roboto on Android, exactly as DESIGN.md
// requires. Atlassian Sans is proprietary and not available to us.
export const theme = {
  colors: {
    surface: '#FFFFFF',
    surfaceSunken: '#F8F8F8',
    text: '#292A2E',
    textSubtle: '#505258',
    textSubtlest: '#6B6E76',
    textInverse: '#FFFFFF',
    textSelected: '#1868DB',
    border: '#0B120E24',
    borderBold: '#7D818A',
    borderInput: '#8C8F97',
    borderFocused: '#4688EC',
    borderSelected: '#1868DB',
    link: '#1868DB',
    brand: '#1868DB',
    backgroundBrandBold: '#1868DB',
    backgroundSelected: '#E9F2FE',
    blanket: '#050C1F75',
    // Semantic roles. Each role means one thing in the app; never use an
    // accent colour as a stand-in for a role.
    danger: {
      background: '#FFECEB',
      backgroundBold: '#C9372C',
      text: '#AE2E24',
      textBolder: '#5D1F1A',
      icon: '#C9372C',
      border: '#E2483D',
    },
    warning: {
      background: '#FFF5DB',
      // Warning bold is light yellow, so text on it stays dark.
      backgroundBold: '#FBC828',
      text: '#9E4C00',
      textBolder: '#693200',
      textInverse: '#292A2E',
      icon: '#E06C00',
      border: '#E06C00',
    },
    success: {
      background: '#EFFFD6',
      backgroundBold: '#5B7F24',
      text: '#4C6B1F',
      textBolder: '#37471F',
      icon: '#6A9A23',
      border: '#6A9A23',
    },
    information: {
      background: '#E9F2FE',
      backgroundBold: '#1868DB',
      text: '#1558BC',
      textBolder: '#123263',
      icon: '#357DE8',
      border: '#357DE8',
    },
  },
  typography: {
    // Body is 17pt, not the web system's 14px: the minimum readable
    // body size on a phone, per Apple HIG and DESIGN.md.
    screenTitle: { fontSize: 28, fontWeight: '700' as const, lineHeight: 34 },
    sectionTitle: { fontSize: 22, fontWeight: '600' as const, lineHeight: 28 },
    heading: { fontSize: 20, fontWeight: '600' as const, lineHeight: 25 },
    body: { fontSize: 17, fontWeight: '400' as const, lineHeight: 25 },
    secondary: { fontSize: 15, fontWeight: '400' as const, lineHeight: 20 },
    caption: { fontSize: 12, fontWeight: '400' as const, lineHeight: 16 },
    buttonLabel: { fontSize: 17, fontWeight: '600' as const, lineHeight: 22 },
    metric: { fontSize: 28, fontWeight: '700' as const, lineHeight: 32 },
  },
  spacing: {
    space050: 4,
    space100: 8,
    space150: 12,
    space200: 16,
    space300: 24,
    space400: 32,
    space500: 40,
  },
  radius: {
    xsmall: 2,
    small: 4,
    medium: 6,
    large: 8,
    xlarge: 12,
    // Pills and avatars: a number larger than any element, so the ends
    // are fully round.
    full: 999,
  },
  motion: {
    // Milliseconds, from DESIGN.md. Ease-out for entrances, ease-in for
    // exits; transform and opacity only, never layout properties.
    duration: {
      instant: 0,
      xxshort: 50,
      xshort: 100,
      short: 150,
      medium: 200,
      long: 250,
      xlong: 400,
      xxlong: 600,
    },
  },
  // Reference-driven auth values. The login and signup cards replicate
  // a reference design the user shared, so these numbers come from
  // that reference, not from the Atlassian tokens above. The 28px card
  // radius and the caps letter-spaced heading are deliberate
  // deviations from DESIGN.md; the pill button keeps brand blue,
  // never warning amber. The button straddles the card's bottom edge:
  // it is 56 tall and overlaps the edge by 28, half its height, so
  // the link below the card needs a top margin of 52 (28 to clear
  // the button's lower half, then a 24 gap). The fields are 80% of
  // the card width, centred, as in the reference. The title-area logo
  // is the original blue mark with a transparent background
  // (assets/images/logo-mark.png), rendered directly on the photo with
  // no tile or card around it: the design has blue in it, so the mark
  // keeps its brand blue, and the white circle inside the pin stays
  // white. The all-white logo is not used here.
  auth: {
    cardRadius: 28,
    cardPadding: 24,
    fieldHeight: 56,
    fieldRadius: 12,
    fieldIconSize: 36,
    fieldIconGlyph: 20,
    fieldWidth: '80%' as const,
    buttonHeight: 56,
    buttonWidth: '60%' as const,
    buttonOverlap: 28,
    belowCardMarginTop: 52,
    logoMarkSize: 104,
    headingFontSize: 15,
    headingLetterSpacing: 2,
  },
  // Reference-driven bottom tab bar values, from the Dribbble "Tab
  // Menu" shot the user picked (shot 16023628 by Mater Agency): a
  // floating dark pill bar, not full-width, with a raised circular
  // disc for the active tab that sinks, travels along the top edge
  // as a blob, and pops up at the new tab. Two deliberate deviations
  // from DESIGN.md, both user-approved: the bar is near-black on a
  // light-theme app (the reference colour), and the disc travels with
  // a springy overshoot, where DESIGN.md bans bounce and elastic
  // easing in product UI. The disc is brand blue, never the
  // reference lime: lime is not in our system. Labels sit under the
  // icons, where the reference has icons only: the user asked for
  // labels. The bar height includes the labels; the disc is 56 wide
  // and its centre rests 14 above the bar's top edge, so 14 of it
  // sits in the cradle dip. The dip is 12 deep when the disc rests
  // and 6 deep while it travels.
  tabs: {
    barHeight: 72,
    barMarginHorizontal: 16,
    barMarginBottom: 16,
    barBackground: '#0F110C',
    barRadius: 36,
    iconSize: 24,
    iconActiveSize: 28,
    labelFontSize: 12,
    iconInactive: '#A8AD95',
    labelInactive: '#A8AD95',
    iconActive: '#FFFFFF',
    labelActive: '#FFFFFF',
    discSize: 56,
    discRestOffset: 14,
    discSink: 24,
    dipHalfWidth: 34,
    dipRestDepth: 12,
    dipTravelDepth: 6,
    // Content under the bar needs this much bottom padding so the
    // last row is never hidden behind the floating bar.
    contentBottomPadding: 120,
  },
} as const;

export type Theme = typeof theme;
