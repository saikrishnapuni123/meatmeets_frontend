import { StyleSheet } from 'react-native';
import { palette } from '../../../design-system/tokens/colors';
import { fontFamily, fontSize, letterSpacing } from '../../../design-system/tokens/typography';

export const logo = StyleSheet.create({
  container: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowRing: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  circle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  forkBase: {
    position: 'absolute',
    width: 6,
    height: 38,
    backgroundColor: palette.white,
    borderRadius: 3,
    bottom: 20,
    opacity: 0.9,
  },
  forkLeft: {
    left: 28,
    transform: [{ rotate: '-12deg' }],
  },
  forkRight: {
    right: 28,
    transform: [{ rotate: '12deg' }],
  },
  meatDrop: {
    width: 34,
    height: 42,
    borderRadius: 17,
    backgroundColor: palette.white,
    position: 'absolute',
    bottom: 14,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 6,
    overflow: 'hidden',
  },
  meatDropBulge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: palette.brand400,
  },
});

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.brand500,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bgGlow: {
    position: 'absolute',
    width: 380,
    height: 380,
    borderRadius: 190,
    backgroundColor: palette.brand400,
    opacity: 0.35,
    top: '20%',
    alignSelf: 'center',
  },
  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  pulseRing: {
    position: 'absolute',
    width: 152,
    height: 152,
    borderRadius: 76,
    backgroundColor: 'rgba(255,255,255,0.07)',
  },
  brandName: {
    fontFamily: fontFamily.black,
    fontSize: fontSize['4xl'],
    color: palette.white,
    letterSpacing: letterSpacing.tight,
    marginBottom: 10,
  },
  tagline: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.72)',
    letterSpacing: letterSpacing.widest,
    textTransform: 'uppercase',
    marginBottom: 40,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  dotMid: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
});
