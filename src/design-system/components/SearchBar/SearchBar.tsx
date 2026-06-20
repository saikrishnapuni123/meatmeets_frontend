import React from 'react';
import { View, StyleSheet, TouchableOpacity, TextInput, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../Typography';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';

export interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onClear?: () => void;
  editable?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search premium cuts...',
  value = '',
  onChangeText,
  onClear,
  editable = true,
  onPress,
  style,
}) => {
  const { theme } = useTheme();

  const containerStyle = {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
  };

  if (!editable) {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPress}
        style={[styles.container, containerStyle, style]}
      >
        <Ionicons name="search-outline" size={20} color={theme.colors.textSecondary} />
        <Typography variant="body" color="textDisabled" style={styles.placeholder}>
          {placeholder}
        </Typography>
      </TouchableOpacity>
    );
  }

  return (
    <View style={[styles.container, containerStyle, style]}>
      <Ionicons name="search-outline" size={20} color={theme.colors.textSecondary} />
      <TextInput
        style={[styles.textInput, { color: theme.colors.textPrimary }]}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textDisabled}
        value={value}
        onChangeText={onChangeText}
        autoCorrect={false}
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={onClear} activeOpacity={0.7} style={styles.clearBtn}>
          <Ionicons name="close-circle" size={18} color={theme.colors.textSecondary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 48,
    borderRadius: borderRadius.md,
    borderWidth: borderWidth.thin,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[3],
    width: '100%',
  },
  placeholder: {
    marginLeft: spacing[2],
  },
  textInput: {
    flex: 1,
    height: '100%',
    marginLeft: spacing[2],
    fontSize: 15,
    paddingVertical: 0,
  },
  clearBtn: {
    padding: spacing[1],
  },
});
