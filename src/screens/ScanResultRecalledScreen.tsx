import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, type } from '../theme/tokens';
import { TabBar } from './TabBar';

export type RecallDetails = {
  productName: string;
  reason: string;
  dangerLevel: string;
  recallNumber: string;
  authority: string;
  injuries: string;
};

// Figma: "2 - Result recalled" (node 1:15)
export function ScanResultRecalledScreen({
  recall,
  onSeeNotice,
  onScanAnother,
}: {
  recall: RecallDetails;
  onSeeNotice: () => void;
  onScanAnother: () => void;
}) {
  const rows: [string, string][] = [
    ['Danger level', recall.dangerLevel],
    ['Recall number', recall.recallNumber],
    ['Recall authority', recall.authority],
    ['Reported injuries', recall.injuries],
  ];

  return (
    <View style={styles.screen}>
      <Text style={styles.header}>Scan result</Text>

      <View style={styles.card}>
        <View style={styles.pill}>
          <Text style={styles.pillText}>RECALLED</Text>
        </View>
        <Text style={styles.productName}>{recall.productName}</Text>
        <Text style={styles.reason}>{recall.reason}</Text>
        {rows.map(([label, value]) => (
          <View key={label} style={styles.row}>
            <Text style={styles.rowLabel}>{label}</Text>
            <Text style={styles.rowValue}>{value}</Text>
          </View>
        ))}
      </View>

      <Pressable style={styles.danger} onPress={onSeeNotice} accessibilityRole="button">
        <Text style={styles.primaryText}>See recall notice</Text>
      </Pressable>

      <Pressable style={styles.secondary} onPress={onScanAnother} accessibilityRole="button">
        <Text style={styles.secondaryText}>Scan another toy</Text>
      </Pressable>

      <TabBar active="Scan" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, paddingTop: 56, paddingHorizontal: 20, gap: 16 },
  header: { fontSize: type.title, fontWeight: '700', color: colors.ink },
  card: {
    width: 350,
    borderRadius: radius.card,
    backgroundColor: colors.dangerSurface,
    padding: 20,
    gap: 10,
  },
  pill: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    backgroundColor: colors.danger,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  pillText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  productName: { fontSize: type.heading, fontWeight: '600', color: colors.ink },
  reason: { fontSize: type.body, color: colors.inkBody },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  rowLabel: { fontSize: type.label, color: colors.inkMuted },
  rowValue: { flex: 1, fontSize: type.label, fontWeight: '500', color: colors.ink, textAlign: 'right' },
  danger: {
    width: 350,
    height: 52,
    borderRadius: radius.button,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: { color: '#FFFFFF', fontSize: type.button, fontWeight: '600' },
  secondary: {
    width: 350,
    height: 52,
    borderRadius: radius.button,
    borderWidth: 1.5,
    borderColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryText: { color: colors.brand, fontSize: type.button, fontWeight: '600' },
});
