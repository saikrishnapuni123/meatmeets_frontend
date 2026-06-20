import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Skeleton } from '../Skeleton';
import { useTheme } from '../../themes/ThemeContext';
import { borderRadius, borderWidth } from '../../tokens/shape';
import { spacing } from '../../tokens/spacing';

const { width } = Dimensions.get('window');

export interface ProductCardSkeletonProps {
  style?: any;
}

export const ProductCardSkeleton: React.FC<ProductCardSkeletonProps> = ({ style }) => {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface,
        },
        style,
      ]}
    >
      <View style={styles.header}>
        <Skeleton width={50} height={16} borderRadius={borderRadius.xs} />
        <Skeleton width={24} height={24} borderRadius={borderRadius.full} />
      </View>

      <Skeleton width={60} height={60} borderRadius={borderRadius.full} style={styles.image} />

      <View style={styles.details}>
        <Skeleton width="85%" height={14} borderRadius={borderRadius.xs} />
        <Skeleton width="50%" height={12} borderRadius={borderRadius.xs} style={{ marginTop: 6 }} />
        <Skeleton width="30%" height={12} borderRadius={borderRadius.xs} style={{ marginTop: 6 }} />

        <View style={styles.footer}>
          <Skeleton width={55} height={18} borderRadius={borderRadius.xs} />
          <Skeleton width={26} height={26} borderRadius={borderRadius.full} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: (width - 48) / 2,
    borderRadius: borderRadius.md,
    borderWidth: borderWidth.thin,
    padding: spacing[3],
    marginBottom: spacing[4],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  image: {
    alignSelf: 'center',
    marginVertical: spacing[3],
  },
  details: {
    marginTop: spacing[1],
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing[4],
  },
});
