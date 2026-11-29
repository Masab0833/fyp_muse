// Design tokens for SafeSafar. Components read from here and nowhere
// else: no hard-coded hex or sizes in components, so a rebrand is one
// file, not a search through every screen.
//
// The base system is DESIGN.md, the adapted Atlassian set. The Ink
// layer on top of it is a set of deliberate, documented deviations,
// listed with their reasons in DESIGN.md under "Ink deviations": ink
// chrome and dark hero surfaces, a warm paper canvas under white
// cards, a display size above the old top of the ramp, two surface
// radii instead of five, and colour kept for safety status and brand
// actions only. The semantic roles and brand blue are untouched.

export const theme = {
  colors: {
    // Paper canvas: the page is warm off-white, cards are white.
    // Reverses DESIGN.md's "white page, bordered cards" rule on
    // purpose: on a phone with photo cards, the slightly warm page
    // separates chrome from content, and white cards read as the
    // objects on top of it.
    paper: '#F4F1EA',
    surface: '#FFFFFF',
    surfaceSunken: '#EEEAE1',
    // Ink chrome: navbar, the dark Home hero, and the wizard band.
    ink950: '#0B0C0E',
    ink900: '#14161A',
    ink700: '#2B2F36',
    ink600: '#3A3F46',
    ink500: '#5B6068',
    // Text on paper and surface. ink700 is 12.6:1 on white, ink500
    // 6.2:1: both clear AA for body copy. ink400 is for placeholder
    // and disabled text only, never prose.
    text: '#14161A',
    textSubtle: '#454A52',
    textSubtlest: '#5B6068',
    textMuted: '#767C85',
    textDisabled: '#9AA0A8',
    textInverse: '#FFFFFF',
    onInk: '#F7F5F0',
    onInkSubtle: '#B4B9C1',
    onInkMuted: '#8D939C',
    textSelected: '#1868DB',
    // Borders on paper and on white. hairline is the one-pixel
    // divider; onInkHairline is the same idea on ink.
    hairline: '#E7E3DA',
    border: '#E7E3DA',
    borderBold: '#7D818A',
    borderInput: '#8C8F97',
    borderFocused: '#4688EC',
    borderSelected: '#1868DB',
    onInkHairline: '#2A2E35',
    link: '#1868DB',
    brand: '#1868DB',
    backgroundBrandBold: '#1868DB',
    backgroundSelected: '#E9F2FE',
    blanket: '#050C1F75',
    // Semantic roles. Each role means one thing in the app; never
    // use an accent colour as a stand-in for a role. Vivid colour
    // is reserved for these: safety status and brand actions.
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
    // Display is the new top of the ramp: screen titles, the Home
    // greeting and the wizard question. Tight tracking at this size
    // is what makes a big headline read as designed rather than
    // merely large.
    display: {
      fontSize: 40,
      fontWeight: '700' as const,
      lineHeight: 44,
      letterSpacing: -1,
    },
    // The wizard question sits between display and screen title: big
    // enough to lead a step, small enough that the longest question
    // stays under two lines on a 320pt phone. Measured, not guessed:
    // 40pt wrapped "Where are you starting from?" onto three lines
    // in the band at 320pt wide.
    question: {
      fontSize: 32,
      fontWeight: '700' as const,
      lineHeight: 38,
      letterSpacing: -0.6,
    },
    // Body is 17pt, not the web system's 14px: the minimum readable
    // body size on a phone, per Apple HIG and DESIGN.md.
    screenTitle: { fontSize: 28, fontWeight: '700' as const, lineHeight: 34 },
    sectionTitle: { fontSize: 22, fontWeight: '600' as const, lineHeight: 28 },
    heading: { fontSize: 20, fontWeight: '600' as const, lineHeight: 25 },
    body: { fontSize: 17, fontWeight: '400' as const, lineHeight: 25 },
    bodySmall: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
    secondary: { fontSize: 15, fontWeight: '400' as const, lineHeight: 20 },
    caption: { fontSize: 12, fontWeight: '400' as const, lineHeight: 16 },
    buttonLabel: { fontSize: 17, fontWeight: '600' as const, lineHeight: 22 },
    metric: { fontSize: 28, fontWeight: '700' as const, lineHeight: 32 },
    metricLarge: { fontSize: 36, fontWeight: '700' as const, lineHeight: 40 },
    metricInk: { fontSize: 40, fontWeight: '700' as const, lineHeight: 44 },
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
    // Two surface radii replace the old four families (8 cards, 16-20
    // Home, 28 auth, 36 navbar). surface is every card, hero, sheet
    // and modal; control is every button, input and chip.
    surface: 24,
    control: 12,
    // Pills and avatars: a number larger than any element, so the
    // ends are fully round.
    full: 999,
  },
  elevation: {
    // Two shadows, from ink. raised is the in-page lift, overlay is
    // for the floating bar and anything above a blanket. Rendering
    // is per platform: iOS shadow tokens, Android elevation.
    raised: {
      color: '#14161A',
      opacity: 0.07,
      radius: 12,
      offsetY: 4,
      elevation: 3,
    },
    overlay: {
      color: '#0B0C0E',
      opacity: 0.24,
      radius: 20,
      offsetY: 12,
      elevation: 12,
    },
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
    // Press feedback: a small scale, not opacity alone. Discrete
    // enough to feel alive, small enough not to wobble a list.
    pressScale: 0.97,
    // Stagger for list entrances. 40ms per row keeps a screen of
    // cards under 400ms in total.
    stagger: 40,
  },
  // Reference-driven auth values. The login and signup cards
  // replicate a reference design the user shared, so these numbers
  // come from that reference, not from the Atlassian tokens above.
  // The 28px card radius and the caps letter-spaced heading are
  // deliberate deviations from DESIGN.md; the pill button keeps
  // brand blue, never warning amber. The button straddles the
  // card's bottom edge: it is 56 tall and overlaps the edge by 28,
  // half its height, so the link below the card needs a top margin
  // of 52 (28 to clear the button's lower half, then a 24 gap). The
  // fields are 80% of the card width, centred, as in the reference.
  // The title-area logo is the original blue mark with a transparent
  // background (assets/images/logo-mark.png), rendered directly on
  // the photo with no tile or card around it. The auth card keeps
  // its reference 28 radius even though cards elsewhere now use 24:
  // the user asked for the auth screens to stay as the reference
  // drew them.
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
  // as a blob, and rises at the new tab. The bar is now the ink
  // chrome token rather than a bespoke near-black, and the inactive
  // icon and label colours are the on-ink muted tokens rather than
  // a bespoke olive, so the bar belongs to the same palette as the
  // rest of the app. The disc travels on a critically damped
  // spring, so it settles without overshooting. The disc is brand
  // blue, never the reference lime: lime is not in our system.
  // Labels sit under the icons, where the reference has icons only:
  // the user asked for labels.
  tabs: {
    barHeight: 72,
    barMarginHorizontal: 16,
    barMarginBottom: 16,
    barRadius: 36,
    iconSize: 24,
    iconActiveSize: 28,
    labelFontSize: 12,
    discSize: 56,
    discRestOffset: 14,
    discSink: 24,
    // Disc spring: critically damped, so the disc moves to the new
    // tab and rises without overshooting or vibrating back and
    // forth. Damping ratio = damping / (2 * sqrt(stiffness * mass)),
    // mass 1 (the Reanimated default): 28 / (2 * sqrt(200)) = 0.99.
    discSpring: { damping: 28, stiffness: 200 },
    dipHalfWidth: 34,
    dipRestDepth: 12,
    dipTravelDepth: 6,
    // Content under the bar needs this much bottom padding so the
    // last row is never hidden behind the floating bar.
    contentBottomPadding: 120,
    // The scrim behind the bar: content fades out under the
    // floating bar instead of colliding with it at full contrast.
    scrimHeight: 140,
  },
  // Home layout values. The hero is the dark conditions card the
  // user asked for: photo, scrim, the upcoming trip and its safety
  // status, over ink chrome. Trip cards sit on paper as white
  // surfaces with the raised shadow.
  home: {
    avatarSize: 44,
    heroHeight: 264,
    heroScrimOpacity: 0.62,
    tripCardRadius: 24,
    tripPhotoWidth: 88,
    headerGap: 20,
  },
  // Trip setup wizard values, from the user's flow plan: one
  // question per screen, a progress bar at the top, a back arrow,
  // and a Next button at the bottom that stays grey until the
  // question is answered. The Ink band at the top carries the step
  // number and the question on ink chrome, so each step opens with
  // the same strong header instead of a plain white page.
  wizard: {
    bandMinHeight: 240,
    bandRadius: 28,
    bandPadding: 20,
    progressTrackHeight: 3,
    contentBottomPadding: 96,
    dropdownFieldHeight: 56,
    dropdownOptionHeight: 48,
    dropdownListMaxHeight: 240,
    calendarDayHeight: 48,
    // Step 4 interest chips: pill toggles, 48 tall like every other
    // touch target, so a tap lands on the chip and not the gap.
    interestChipMinHeight: 48,
    // Step 3 destination cards: the photo is 112 tall in a
    // 2-column grid, so a card is about 160 wide on a narrow
    // phone and all 9 fit in a short scroll.
    destinationPhotoHeight: 112,
    // Step 5 budget slider: the track is 8 tall, the thumb a 28
    // circle, and the whole slider row is 48 tall so the hit
    // area is the minimum touch target. The traveller counter
    // buttons are 48 square for the same reason.
    budgetSliderTrackHeight: 8,
    budgetSliderThumbSize: 28,
    budgetSliderHitHeight: 48,
    travelerCounterButtonSize: 48,
    nextButtonHeight: 56,
    nextDisabledBackground: '#C9C4B8',
    nextDisabledText: '#6B665C',
  },
} as const;

export type Theme = typeof theme;
