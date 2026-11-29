import type { ReactNode } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { theme } from '../theme';

// The login screen's photo backdrop: the Hunza Valley from Eagle's
// Nest, with a dark scrim over it. The scrim is the modal blanket
// token at 0.7: stronger than the 0.45 used before, because the
// reference design darkens its photo this far and the white logo in
// the title area needs the darker sky to read against. The scenery
// stays visible above and below the card. The photo is decorative,
// so it is hidden from assistive tech.
// No text ever sits on the photo itself except the white link below
// the card, as in the reference: everything readable lives in the
// opaque white card, so contrast is the same token pairs as the
// plain screen. That is the whole point of the scrim-and-card
// pattern: the background can be any photo and the text still holds
// 4.5:1.
// ImageBackground is deprecated in this React Native version, so this
// is a View with an absolutely positioned Image instead, which is the
// replacement the deprecation message itself points to.
const SCRIM_OPACITY = 0.7;

type LoginBackgroundProps = {
  children: ReactNode;
};

export default function LoginBackground({ children }: LoginBackgroundProps) {
  return (
    <View testID="login-background" style={styles.background}>
      <Image
        source={require('../../assets/images/login-background.jpg')}
        resizeMode="cover"
        style={styles.photo}
        importantForAccessibility="no"
        accessibilityElementsHidden
      />
      <View style={styles.scrim} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  photo: {
    ...StyleSheet.absoluteFill,
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: theme.colors.blanket,
    opacity: SCRIM_OPACITY,
  },
});
