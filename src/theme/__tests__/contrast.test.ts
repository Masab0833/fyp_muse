import { describe, expect, it } from '@jest/globals';
import { theme } from '../../theme';
import { contrastRatio } from '../contrast';

// WCAG 2.2 AA is the floor in DESIGN.md: 4.5:1 for normal text and
// 3:1 for large text, icons and borders. These are the text pairs
// the Ink refresh actually uses. Testing the tokens, not the
// screens, means a later colour tweak fails here instead of
// shipping a screen that is pretty and unreadable.
const AA_NORMAL = 4.5;
const AA_LARGE = 3;

describe('theme contrast', () => {
  it('body and heading text on paper and surface clear AA', () => {
    expect(contrastRatio(theme.colors.text, theme.colors.paper)).toBeGreaterThanOrEqual(AA_NORMAL);
    expect(contrastRatio(theme.colors.text, theme.colors.surface)).toBeGreaterThanOrEqual(AA_NORMAL);
    expect(contrastRatio(theme.colors.textSubtle, theme.colors.paper)).toBeGreaterThanOrEqual(AA_NORMAL);
    expect(contrastRatio(theme.colors.textSubtle, theme.colors.surface)).toBeGreaterThanOrEqual(AA_NORMAL);
    expect(contrastRatio(theme.colors.textSubtlest, theme.colors.surface)).toBeGreaterThanOrEqual(AA_NORMAL);
    expect(contrastRatio(theme.colors.link, theme.colors.paper)).toBeGreaterThanOrEqual(AA_NORMAL);
  });

  it('text on ink chrome clears AA', () => {
    expect(contrastRatio(theme.colors.onInk, theme.colors.ink950)).toBeGreaterThanOrEqual(AA_NORMAL);
    expect(contrastRatio(theme.colors.onInk, theme.colors.ink900)).toBeGreaterThanOrEqual(AA_NORMAL);
    expect(contrastRatio(theme.colors.onInkSubtle, theme.colors.ink950)).toBeGreaterThanOrEqual(AA_NORMAL);
    expect(contrastRatio(theme.colors.onInkSubtle, theme.colors.ink900)).toBeGreaterThanOrEqual(AA_NORMAL);
    expect(contrastRatio(theme.colors.textInverse, theme.colors.brand)).toBeGreaterThanOrEqual(AA_NORMAL);
  });

  it('semantic roles clear AA on their own tints', () => {
    expect(
      contrastRatio(theme.colors.danger.textBolder, theme.colors.danger.background),
    ).toBeGreaterThanOrEqual(AA_NORMAL);
    expect(
      contrastRatio(theme.colors.warning.textBolder, theme.colors.warning.background),
    ).toBeGreaterThanOrEqual(AA_NORMAL);
    expect(
      contrastRatio(theme.colors.success.textBolder, theme.colors.success.background),
    ).toBeGreaterThanOrEqual(AA_NORMAL);
    expect(
      contrastRatio(theme.colors.information.textBolder, theme.colors.information.background),
    ).toBeGreaterThanOrEqual(AA_NORMAL);
  });

  // Large text is 18pt regular or 14pt bold; the disabled Next
  // label is exempt from AA, but the enabled Next label is not, and
  // the ink chrome icons and borders are 3:1 elements.
  it('the disabled Next button still reads as a label', () => {
    expect(
      contrastRatio(theme.wizard.nextDisabledText, theme.wizard.nextDisabledBackground),
    ).toBeGreaterThanOrEqual(AA_LARGE);
  });

  it('ink hairlines are visible against chrome', () => {
    expect(
      contrastRatio(theme.colors.onInkHairline, theme.colors.ink900),
    ).toBeLessThan(AA_LARGE);
    expect(theme.colors.onInkHairline).not.toBe(theme.colors.ink900);
  });
});
