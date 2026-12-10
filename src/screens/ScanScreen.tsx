import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, type } from '../theme/tokens';
import { TabBar } from './TabBar';

// Figma: "1 - Scan" (node 1:2)
export function ScanScreen({
  onCheck,
  onEnterCode,
}: {
  onCheck: () => void;
  onEnterCode: () => void;
}) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Greenlight</Text>
      <Text style={styles.subtitle}>Scan a toy to check for recalls and reviews</Text>

      <View style={styles.viewfinder}>
        <View style={styles.reticle} />
        <Text style={styles.viewfinderHint}>Align the toy or its barcode inside the frame</Text>
      </View>

      <Pressable style={styles.primary} onPress={onCheck} accessibilityRole="button">
        <Text style={styles.primaryText}>Check this toy</Text>
      </Pressable>

      <Pressable onPress={onEnterCode} accessibilityRole="link">
        <Text style={styles.link}>Enter a barcode or UPC instead</Text>
      </Pressable>

      <TabBar active="Scan" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 56,
    paddingHorizontal: 20,
    gap: 16,
  },
  title: { fontSize: type.title, fontWeight: '700', color: colors.ink },
  subtitle: { fontSize: type.body, color: colors.inkMuted },
  viewfinder: {
    width: 350,
    height: 360,
    borderRadius: radius.viewfinder,
    backgroundColor: colors.viewfinder,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  reticle: {
    width: 220,
    height: 220,
    borderRadius: radius.card,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  viewfinderHint: { color: '#FFFFFF', fontSize: type.body, textAlign: 'center' },
  primary: {
    width: 350,
    height: 52,
    borderRadius: radius.button,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: { color: '#FFFFFF', fontSize: type.button, fontWeight: '600' },
  link: { color: colors.brand, fontSize: type.body, fontWeight: '500' },
});
