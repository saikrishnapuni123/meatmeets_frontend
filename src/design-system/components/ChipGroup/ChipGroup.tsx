import React from 'react';
import { View, ScrollView, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { Chip } from '../Chip';

export interface ChipGroupProps {
  options: string[];
  selectedOption: string;
  onSelect: (option: string) => void;
  horizontal?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const ChipGroup: React.FC<ChipGroupProps> = ({
  options,
  selectedOption,
  onSelect,
  horizontal = true,
  style,
}) => {
  const renderChips = () =>
    options.map((option) => (
      <Chip
        key={option}
        label={option}
        selected={option === selectedOption}
        onPress={() => onSelect(option)}
      />
    ));

  if (horizontal) {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[styles.horizontalContainer, style]}
      >
        {renderChips()}
      </ScrollView>
    );
  }

  return <View style={[styles.verticalContainer, style]}>{renderChips()}</View>;
};

const styles = StyleSheet.create({
  horizontalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingRight: 16,
  },
  verticalContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
