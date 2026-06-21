import { StyleSheet, Dimensions } from 'react-native';
import { palette } from '../../../design-system/tokens/colors';
import { borderRadius, shadows } from '../../../design-system/tokens/shape';
import { spacing, screenPadding } from '../../../design-system/tokens/spacing';
import { fontFamily } from '../../../design-system/tokens/typography';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const ill = StyleSheet.create({
  container: {
    width: 260,
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
  },
  circleOutline: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: palette.white,
    borderWidth: 2,
    borderColor: palette.neutral100,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    ...shadows.md,
  },
  emojiIcon: {
    fontSize: 72,
    zIndex: 2,
  },
  pasture: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '40%',
    backgroundColor: 'rgba(46, 125, 50, 0.08)',
    borderTopWidth: 1.5,
    borderColor: 'rgba(46, 125, 50, 0.15)',
  },
  farmBadge: {
    position: 'absolute',
    bottom: 22,
    backgroundColor: palette.success500,
    borderRadius: borderRadius.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
    zIndex: 3,
  },
  badgeText: {
    fontSize: 9,
    fontFamily: fontFamily.bold,
    letterSpacing: 0.5,
  },
  forkKnifeContainer: {
    position: 'absolute',
    right: 28,
    bottom: 28,
    backgroundColor: palette.white,
    padding: 10,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: palette.neutral100,
    zIndex: 4,
    ...shadows.sm,
  },
  dialScale: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1,
    borderColor: palette.neutral200,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dialTick: {
    position: 'absolute',
    width: 2,
    height: 8,
    backgroundColor: palette.neutral300,
  },
  weightBadge: {
    position: 'absolute',
    bottom: 20,
    backgroundColor: palette.brand500,
    borderRadius: borderRadius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
    zIndex: 3,
  },
  scaleBase: {
    position: 'absolute',
    bottom: 12,
    width: 90,
    height: 16,
    backgroundColor: palette.neutral200,
    borderRadius: borderRadius.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scaleDialIndicator: {
    width: 14,
    height: 6,
    backgroundColor: palette.brand500,
    borderRadius: 3,
  },
  speedLine: {
    position: 'absolute',
    height: 4,
    backgroundColor: palette.neutral200,
    borderRadius: 2,
    opacity: 0.6,
  },
  locationMarker: {
    position: 'absolute',
    top: 25,
    right: 35,
    backgroundColor: palette.white,
    padding: 6,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: palette.neutral100,
    ...shadows.sm,
  },
  homeArrival: {
    position: 'absolute',
    bottom: 25,
    left: 25,
    backgroundColor: palette.white,
    padding: 10,
    borderRadius: borderRadius.full,
    borderWidth: 1.5,
    borderColor: palette.neutral200,
    ...shadows.sm,
  },
});

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.neutral50,
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: screenPadding.horizontal,
  },
  logoRow: {
    flex: 1,
  },
  logoText: {
    fontFamily: fontFamily.bold,
  },
  skipButton: {
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[3],
  },
  slideWidth: {
    width: SCREEN_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: screenPadding.horizontal,
  },
  illustrationWrapper: {
    height: SCREEN_HEIGHT * 0.38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrapper: {
    height: SCREEN_HEIGHT * 0.22,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: spacing[2],
  },
  slideTitle: {
    fontFamily: fontFamily.bold,
    marginBottom: spacing[3],
    color: palette.neutral900,
  },
  slideSubtitle: {
    lineHeight: 22,
  },
  bottomPanel: {
    paddingHorizontal: screenPadding.horizontal,
    paddingBottom: spacing[6],
    alignItems: 'center',
  },
  indicatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 30,
    marginBottom: spacing[5],
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  actionButton: {
    width: '100%',
    marginBottom: spacing[4],
  },
  loginLink: {
    paddingVertical: spacing[2],
  },
  loginBold: {
    fontFamily: fontFamily.bold,
  },
  spacer: {
    height: 36,
  },
});
