import React from 'react';
import { View, TouchableOpacity, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Typography } from '../Typography';
import { useTheme } from '../../themes/ThemeContext';
import { inset, screenPadding } from '../../tokens/spacing';
import { borderWidth } from '../../tokens/shape';

export interface StackScreenHeaderProps {
  /** The title of the header */
  title: string | React.ReactNode;
  /** Custom action on back button press. If omitted, calls navigation.goBack() */
  onBackPress?: () => void;
  /** Whether to show the back button (default true) */
  showBackButton?: boolean;
  /** Right-aligned component to render in the header */
  rightComponent?: React.ReactNode;
  /** Additional styling for the header container */
  style?: StyleProp<ViewStyle>;
}

export const StackScreenHeader: React.FC<StackScreenHeaderProps> = ({
  title,
  onBackPress,
  showBackButton = true,
  rightComponent,
  style,
}) => {
  const { theme } = useTheme();
  const navigation = useNavigation();

  return (
    <View style={[styles.header, { borderBottomColor: theme.colors.border }, style]}>
      <View style={styles.leftContainer}>
        {showBackButton && (
          <TouchableOpacity
            onPress={onBackPress || (() => navigation.goBack())}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-back" size={24} color={theme.colors.textPrimary} />
          </TouchableOpacity>
        )}
        {typeof title === 'string' ? (
          <Typography
            variant="h3"
            style={[
              styles.headerTitle,
              { marginLeft: showBackButton ? 8 : 0 }
            ]}
            numberOfLines={1}
          >
            {title}
          </Typography>
        ) : (
          <View style={[styles.titleComponent, { marginLeft: showBackButton ? 8 : 0 }]}>
            {title}
          </View>
        )}
      </View>

      {rightComponent && (
        <View style={styles.rightContainer}>{rightComponent}</View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: screenPadding.horizontal,
    paddingTop: 60,
    paddingBottom: inset.base,
    borderBottomWidth: borderWidth.thin,
    height: 110, // stable height including padding top
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    padding: 4,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
  },
  titleComponent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});
