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
  header: {
    marginBottom: spacing[6],
  },
  title: {
    fontFamily: fontFamily.bold,
    marginBottom: spacing[2],
  },
  subtitle: {
    lineHeight: 20,
  },
  phoneNumber: {
    fontFamily: fontFamily.bold,
    marginTop: spacing[1],
  },
  testHintBox: {
    backgroundColor: palette.brand50,
    padding: spacing[3],
    borderRadius: borderRadius.md,
    marginBottom: spacing[6],
    borderWidth: 1,
    borderColor: palette.brand200,
  },
  testHintText: {
    lineHeight: 18,
  },
  boldText: {
    fontFamily: fontFamily.bold,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing[4],
    width: '100%',
  },
  otpInputBox: {
    width: 48,
    height: 56,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    fontSize: 22,
    fontFamily: fontFamily.bold,
    color: palette.neutral900,
    shadowColor: '#1C1410',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  errorText: {
    fontFamily: fontFamily.medium,
    marginBottom: spacing[4],
  },
  timerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing[4],
  },
  timerBold: {
    fontFamily: fontFamily.bold,
  },
  resendBtn: {
    paddingVertical: spacing[1.5],
    paddingHorizontal: spacing[4],
  },
  resendText: {
    fontFamily: fontFamily.bold,
  },
  verifyButton: {
    width: '100%',
    marginTop: spacing[4],
  },
});
