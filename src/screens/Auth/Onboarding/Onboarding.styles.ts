import { StyleSheet, Dimensions } from 'react-native';
import { palette } from '../../../design-system/tokens/colors';
import { borderRadius, shadows } from '../../../design-system/tokens/shape';
import { spacing, screenPadding } from '../../../design-system/tokens/spacing';
import { fontFamily } from '../../../design-system/tokens/typography';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.neutral50,
  },
  header: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: screenPadding.horizontal,
    zIndex: 10,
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
    height: SCREEN_HEIGHT,
    backgroundColor: palette.neutral50,
  },
  illustrationWrapper: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.45,
    overflow: 'hidden',
  },
  illustrationImage: {
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 100,
  },
  textWrapper: {
    flex: 1,
    paddingHorizontal: screenPadding.horizontal,
    paddingTop: spacing[6],
    paddingBottom: SCREEN_HEIGHT * 0.28,
    alignItems: 'center',
    justifyContent: 'flex-start',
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
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: screenPadding.horizontal,
    alignItems: 'center',
    zIndex: 10,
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
