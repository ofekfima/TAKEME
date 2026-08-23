import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { colors } from '../theme/colors';

const SERVICES = ['Daily walks', 'Puppy visits', 'Weekend care', 'Drop-in feeding'];

const REVIEWS = [
  { id: '1', author: 'Dana R.', text: 'Super reliable and my dog loves her!' },
  { id: '2', author: 'Omer S.', text: 'Always on time, great communication.' },
];

export default function DogWalkerProfileScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.avatar} />
        <Text style={styles.name}>Maya Cohen</Text>
        <Text style={styles.tagline}>Dog walker · Tel Aviv</Text>
        <View style={styles.ratingRow}>
          <Text style={styles.rating}>★ 4.9</Text>
          <Text style={styles.ratingCount}>(128 reviews)</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>3 yrs</Text>
          <Text style={styles.statLabel}>Experience</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>240+</Text>
          <Text style={styles.statLabel}>Walks done</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>₪45</Text>
          <Text style={styles.statLabel}>Per walk</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.bio}>
          Hi! I&apos;m Maya, a dog lover with 3 years of experience walking dogs of all sizes
          and temperaments. I&apos;m available mornings and evenings, and I always send photo
          updates during the walk.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Services</Text>
        <View style={styles.servicesWrap}>
          {SERVICES.map((service) => (
            <View key={service} style={styles.serviceChip}>
              <Text style={styles.serviceChipText}>{service}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Reviews</Text>
        {REVIEWS.map((review) => (
          <View key={review.id} style={styles.reviewCard}>
            <Text style={styles.reviewAuthor}>{review.author}</Text>
            <Text style={styles.reviewText}>{review.text}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.bookButton}>
        <Text style={styles.bookButtonText}>Book a walk</Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    padding: 24,
    paddingTop: 64,
    paddingBottom: 48,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.primaryTint,
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
  },
  tagline: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  rating: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
  ratingCount: {
    fontSize: 13,
    color: colors.textSecondary,
    marginLeft: 6,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
  },
  bio: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textPrimary,
  },
  servicesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  serviceChip: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  serviceChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  reviewCard: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  reviewAuthor: {
    fontWeight: '700',
    fontSize: 13,
    marginBottom: 4,
  },
  reviewText: {
    fontSize: 13,
    color: colors.textPrimary,
  },
  bookButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  bookButtonText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 16,
  },
});
