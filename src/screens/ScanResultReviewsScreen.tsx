import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, type } from '../theme/tokens';
import { TabBar } from './TabBar';

export type ReviewSnippet = { rating: number; text: string; source: string };

// Figma: "3 - Result reviews" (node 1:42)
// Shown when no official recall matches but reviews mention broken pieces.
export function ScanResultReviewsScreen({
  matchCount,
  siteCount,
  reviews,
  onReport,
}: {
  matchCount: number;
  siteCount: number;
  reviews: ReviewSnippet[];
  onReport: () => void;
}) {
  return (
    <View style={styles.screen}>
      <Text style={styles.header}>Scan result</Text>

      <View style={styles.card}>
        <View style={styles.pill}>
          <Text style={styles.pillText}>REVIEWS WARNING</Text>
        </View>
        <Text style={styles.heading}>Not recalled, but buyers report broken pieces</Text>
        <Text style={styles.body}>
          No official recall matches this toy. Reviews on shopping and forum sites mention parts that
          snap or come loose.
        </Text>
        <Text style={styles.stat}>
          {matchCount} matching reviews across {siteCount} sites
        </Text>
      </View>

      <Text style={styles.sectionTitle}>What reviewers say</Text>
      {reviews.map((review, i) => (
        <View key={i} style={styles.review}>
          <Text style={styles.rating}>{review.rating} of 5 stars</Text>
          <Text style={styles.body}>{review.text}</Text>
          <Text style={styles.source}>Source: {review.source}</Text>
        </View>
      ))}

      <Pressable style={styles.primary} onPress={onReport} accessibilityRole="button">
        <Text style={styles.primaryText}>Report a concern</Text>
      </Pressable>

      <TabBar active="Community" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, paddingTop: 56, paddingHorizontal: 20, gap: 16 },
  header: { fontSize: type.title, fontWeight: '700', color: colors.ink },
  card: {
    width: 350,
    borderRadius: radius.card,
    backgroundColor: colors.warningSurface,
    padding: 20,
    gap: 10,
  },
  pill: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    backgroundColor: colors.warning,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  pillText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  heading: { fontSize: type.heading, fontWeight: '600', color: colors.ink },
  body: { fontSize: type.body, color: colors.inkBody },
  stat: { fontSize: type.label, fontWeight: '500', color: colors.warningText },
  sectionTitle: { fontSize: type.button, fontWeight: '600', color: colors.ink },
  review: {
    width: 350,
    borderRadius: radius.button,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 14,
    gap: 6,
  },
  rating: { fontSize: type.label, fontWeight: '500', color: colors.warning },
  source: { fontSize: type.caption, color: colors.inkFaint },
  primary: {
    width: 350,
    height: 52,
    borderRadius: radius.button,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: { color: '#FFFFFF', fontSize: type.button, fontWeight: '600' },
});
