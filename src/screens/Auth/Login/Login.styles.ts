import { StyleSheet } from 'react-native';
import { palette } from '../../../design-system/tokens/colors';
import { spacing, screenPadding } from '../../../design-system/tokens/spacing';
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
    paddingTop: spacing[8],
    paddingBottom: spacing[6],
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing[8],
  },
  logoBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: palette.brand500,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[4],
  },
  logoIcon: {
    fontSize: 32,
  },
  title: {
    fontFamily: fontFamily.bold,
    marginBottom: spacing[1.5],
  },
  subtitle: {
    textAlign: 'center',
    paddingHorizontal: spacing[4],
  },
  form: {
    marginBottom: spacing[6],
  },
  inputLabel: {
    marginBottom: spacing[2],
  },
  flagContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
  },
  flagEmoji: {
    fontSize: 18,
    marginRight: 4,
  },
  countryCode: {
    fontFamily: fontFamily.semiBold,
    marginRight: 8,
  },
  dividerLine: {
    width: 1,
    height: 20,
    backgroundColor: palette.neutral300,
    marginRight: 4,
  },
  errorText: {
    marginTop: spacing[2],
    fontFamily: fontFamily.medium,
  },
  primaryButton: {
    marginTop: spacing[5],
    width: '100%',
  },
  forgotLink: {
    marginTop: spacing[4],
    alignSelf: 'center',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing[5],
  },
  horizontalLine: {
    flex: 1,
    height: 1,
    backgroundColor: palette.neutral200,
  },
  dividerText: {
    marginHorizontal: spacing[3],
    fontFamily: fontFamily.bold,
  },
  googleButton: {
    width: '100%',
    borderColor: palette.neutral300,
    marginBottom: spacing[8],
  },
  googleIcon: {
    marginRight: spacing[2],
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
    paddingVertical: spacing[2],
  },
  signupBold: {
    fontFamily: fontFamily.bold,
  },
});
