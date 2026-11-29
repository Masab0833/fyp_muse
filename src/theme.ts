// Design tokens for SafeSafar. Components read from here and nowhere
// else: no hard-coded hex or sizes in components, so a rebrand is one
// file, not a search through every screen.
//
// The system is light and airy: a warm near-white canvas, white cards
// that lift on soft shadows rather than borders, filled fields instead
// of outlined ones, pill buttons, and generous space. There are no
// black or near-black surfaces anywhere in the app. Text is dark, but
// every painted surface is white, warm grey or brand blue, so the
// screen stays bright and the colour stays meaningful.
//
// The base is DESIGN.md (Atlassian adapted). The departures this app
// makes on purpose are listed in DESIGN.md under "Airy revamp".

export const theme = {
  colors: {
    // Canvas is a warm near-white, cards are pure white. The tiny
    // warmth is what stops a white card on a white page disappear.
    canvas: '#FAF9F6',
    surface: '#FFFFFF',
    surfaceSunken: '#F3F1EC',
    field: '#F3F1EC',
    // Text: warm near-black, never pure black.
    text: '#1E1C19',
    textSubtle: '#5E5A53',
    textMuted: '#8C877E',
    textDisabled: '#A8A29A',
    textInverse: '#FFFFFF',
    // Brand: the one action colour.
    brand: '#1868DB',
    brandPressed: '#1257BC',
    brandSoft: '#EAF2FE',
    link: '#1868DB',
    backgroundBrandBold: '#1868DB',
    backgroundSelected: '#EAF2FE',
    borderSelected: '#1868DB',
    // Lines are used sparingly: one hairline under a bar, a divider
    // inside a list. Cards lift with shadow, not border.
    border: '#EFECE6',
    hairline: '#EFECE6',
    borderStrong: '#DCD8D0',
    borderInput: '#E4E0D8',
    borderFocused: '#1868DB',
    textSelected: '#1868DB',
    // Photo scrims only: auth screens and the plan hero put white
    // text on a photo, so the photo needs a wash. This is not a UI
    // surface, and it never fills a card or a control.
    blanket: '#0A1120',
    // Semantic roles. Vivid colour means one thing only: safety.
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
    // Display leads a screen. Tight tracking at this size is what
    // makes a big headline read as designed rather than merely large.
    display: {
      fontSize: 34,
      fontWeight: '700' as const,
      lineHeight: 40,
      letterSpacing: -0.8,
    },
    // The wizard question: big, but short enough to stay on two
    // lines at 320pt wide.
    question: {
      fontSize: 28,
      fontWeight: '700' as const,
      lineHeight: 34,
      letterSpacing: -0.5,
    },
    sectionTitle: { fontSize: 21, fontWeight: '600' as const, lineHeight: 27 },
    heading: { fontSize: 18, fontWeight: '600' as const, lineHeight: 24 },
    // Body is 17pt, not the web system's 14px: the minimum readable
    // body size on a phone, per Apple HIG and DESIGN.md.
    body: { fontSize: 17, fontWeight: '400' as const, lineHeight: 25 },
    bodySmall: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
    secondary: { fontSize: 15, fontWeight: '400' as const, lineHeight: 21 },
    // A caption that labels a small control or a field.
    label: {
      fontSize: 13,
      fontWeight: '600' as const,
      lineHeight: 18,
      letterSpacing: 0.1,
    },
    caption: { fontSize: 12, fontWeight: '400' as const, lineHeight: 17 },
    buttonLabel: { fontSize: 17, fontWeight: '600' as const, lineHeight: 22 },
    metric: { fontSize: 28, fontWeight: '700' as const, lineHeight: 32 },
    metricLarge: { fontSize: 34, fontWeight: '700' as const, lineHeight: 38 },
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
    // Two surface radii plus pill. Cards and sheets are 20; inputs
    // and compact controls 14; buttons and chips are pills.
    surface: 20,
    control: 14,
    full: 999,
  },
  elevation: {
    // Soft, warm shadows instead of borders. Every card uses card;
    // the floating bar and sheets use overlay. Both are low opacity
    // with a large blur, which is what reads as "soft" on a phone.
    card: {
      color: '#3A3427',
      opacity: 0.07,
      radius: 20,
      offsetY: 10,
      elevation: 3,
    },
    control: {
      color: '#3A3427',
      opacity: 0.06,
      radius: 14,
      offsetY: 6,
      elevation: 2,
    },
    // A coloured shadow under the primary button. This is the one
    // bold shadow in the app and it is why the button feels raised.
    brand: {
      color: '#1868DB',
      opacity: 0.3,
      radius: 22,
      offsetY: 10,
      elevation: 6,
    },
    overlay: {
      color: '#2A251C',
      opacity: 0.16,
      radius: 32,
      offsetY: 16,
      elevation: 16,
    },
  },
  motion: {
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
    pressScale: 0.97,
    stagger: 40,
  },
  // Reference-driven auth values. The login and signup cards
  // replicate a reference design the user shared, so these numbers
  // come from that reference, not from the tokens above. The fields
  // are 80% of the card width, centred. The button straddles the
  // card's bottom edge: 56 tall, overlapping by 28, so the link
  // below needs a 52 top margin.
  auth: {
    cardRadius: 20,
    cardPadding: 24,
    fieldHeight: 56,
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
  // The bottom bar, restored at the user's request: the dark floating
  // pill from the Dribbble "Tab Menu" shot with the raised circular
  // disc that travels between tabs. It was replaced in the Airy pass
  // and the user asked for it back by name, so it is the one dark
  // surface in the app and it is deliberate.
  //
  // The disc sinks, travels along the top edge as a blob, and rises
  // at the new tab, on a critically damped spring: damping 28 over
  // 2 * sqrt(200) gives a ratio of 0.99, so it settles without the
  // back-and-forth vibration the user asked to remove. The disc is
  // brand blue, never the reference lime. The bar's top edge dips in
  // a cradle under the disc via TabBarBackground's SVG path.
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
    discSpring: { damping: 28, stiffness: 200 },
    dipHalfWidth: 34,
    dipRestDepth: 12,
    dipTravelDepth: 6,
    // Content under the bar needs this much bottom padding so the
    // last row is never hidden behind the floating bar.
    contentBottomPadding: 120,
    // The scrim behind the bar: content fades out under the floating
    // bar instead of colliding with it at full contrast.
    scrimHeight: 140,
  },
  // Home layout values.
  home: {
    avatarSize: 44,
    nextTripPhotoHeight: 168,
    tripPhotoSize: 76,
    headerGap: 18,
  },
  // Trip setup wizard values. One question per screen, a light step
  // header, and a Next button pinned at the bottom.
  wizard: {
    progressTrackHeight: 4,
    contentBottomPadding: 96,
    dropdownFieldHeight: 56,
    dropdownOptionHeight: 56,
    dropdownListMaxHeight: 400,
    sheetMaxHeightRatio: 0.72,
    calendarDayHeight: 48,
    interestChipMinHeight: 48,
    destinationPhotoHeight: 112,
    budgetSliderTrackHeight: 6,
    budgetSliderThumbSize: 26,
    budgetSliderHitHeight: 48,
    travelerCounterButtonSize: 52,
    nextButtonHeight: 56,
    nextDisabledBackground: '#EEEAE3',
    nextDisabledText: '#6F6A62',
  },
} as const;

export type Theme = typeof theme;
