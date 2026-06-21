import { StyleSheet } from 'react-native';
import { palette } from '../../../design-system/tokens/colors';
import { spacing, screenPadding } from '../../../design-system/tokens/spacing';
import { borderRadius, shadows } from '../../../design-system/tokens/shape';
import { fontFamily } from '../../../design-system/tokens/typography';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.neutral50,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: screenPadding.horizontal,
    paddingTop: spacing[4],
    paddingBottom: spacing[6],
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[6],
    ...shadows.sm,
  },
  innerContent: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    marginBottom: spacing[6],
  },
  title: {
    fontFamily: fontFamily.bold,
    marginBottom: spacing[2],
  },
  subtitle: {
    lineHeight: 22,
  },
  form: {
    marginBottom: spacing[8],
  },
  inputLabel: {
    marginBottom: spacing[2],
  },
  errorText: {
    marginTop: spacing[2],
    fontFamily: fontFamily.medium,
  },
  primaryButton: {
    marginTop: spacing[6],
    width: '100%',
  },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[2],
  },
  successIconBadge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: palette.success100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[6],
  },
  successTitle: {
    fontFamily: fontFamily.bold,
    marginBottom: spacing[3],
  },
  successSubtitle: {
    lineHeight: 22,
    marginBottom: spacing[8],
  },
  simulationCard: {
    backgroundColor: palette.brand50,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: palette.brand200,
    padding: spacing[4],
    width: '100%',
    marginBottom: spacing[6],
  },
  simText: {
    lineHeight: 18,
    marginBottom: spacing[3],
  },
  simButton: {
    height: 42,
    borderColor: palette.brand500,
  },
  backToLoginButton: {
    width: '100%',
  },
});
