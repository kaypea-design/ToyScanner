import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, type } from '../theme/tokens';

export type TabName = 'Scan' | 'Recalls' | 'Community';
const TABS: TabName[] = ['Scan', 'Recalls', 'Community'];

// Bottom navigation. Pinned to the bottom of the screen.
export function TabBar({ active }: { active: TabName }) {
  return (
    <View style={styles.bar}>
      {TABS.map((tab) => {
        const selected = tab === active;
        return (
          <Text
            key={tab}
            style={[styles.label, selected && styles.labelActive]}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
          >
            {tab}
          </Text>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 84,
    paddingTop: 12,
    paddingBottom: 28,
    paddingHorizontal: 40,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: { fontSize: type.caption, color: colors.inkFaint },
  labelActive: { color: colors.brand, fontWeight: '600' },
});
