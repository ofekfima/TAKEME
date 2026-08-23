import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import BackButton from '../components/BackButton';
import LanguageToggle from '../components/LanguageToggle';
import Text from '../components/Text';
import { edgeStyle, useIsRTL } from '../i18n/rtl';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../navigation/types';

const AVATAR_SIZE = 110;

const REVIEWS = [
  {
    id: '1',
    author: 'Dana R.',
    rating: 5,
    text: 'Super reliable and my dog loves her!',
    avatar: 'https://i.pravatar.cc/100?img=5',
  },
  {
    id: '2',
    author: 'Omer S.',
    rating: 5,
    text: 'Always on time, great communication.',
    avatar: 'https://i.pravatar.cc/100?img=15',
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <View style={styles.starsRow}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Ionicons
          key={index}
          name={index < rating ? 'star' : 'star-outline'}
          size={13}
          color={colors.star}
        />
      ))}
    </View>
  );
}

export default function DogWalkerProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { t } = useTranslation();
  const isRTL = useIsRTL();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerWrap}>
        <LinearGradient
          colors={[colors.gradientStart, colors.gradientEnd]}
          style={styles.gradient}
        >
          <BackButton tone="light" style={[styles.backButton, edgeStyle(isRTL, 'start', 20)]} />
          <LanguageToggle
            tone="light"
            style={[styles.languageToggle, edgeStyle(isRTL, 'end', 20)]}
          />
          <View style={[styles.verifiedBadge, edgeStyle(isRTL, 'end', 20)]}>
            <Ionicons name="shield-checkmark" size={13} color={colors.primary} />
            <Text style={styles.verifiedText}>{t('profile.verified')}</Text>
          </View>
        </LinearGradient>
        <Image
          source={{ uri: 'https://i.pravatar.cc/220?img=32' }}
          style={styles.avatar}
        />
      </View>

      <View style={styles.body}>
        <View style={styles.identityRow}>
          <Text style={styles.name}>Maya Cohen</Text>
          <Text style={styles.dot}>·</Text>
          <Text style={styles.meta}>0.4 km away</Text>
          <Text style={styles.dot}>·</Text>
          <Ionicons name="star" size={13} color={colors.star} />
          <Text style={styles.meta}>4.9</Text>
        </View>

        <Text style={styles.bio}>
          Hi! I&apos;m Maya, a dog lover with 3 years of experience walking dogs of all sizes
          and temperaments. I&apos;m available mornings and evenings, and I always send photo
          updates during the walk.
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>240+</Text>
            <Text style={styles.statLabel}>{t('profile.statsWalksCompleted')}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>₪45</Text>
            <Text style={styles.statLabel}>{t('profile.statsPricePerWalk')}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('profile.reviewsTitle')}</Text>
          {REVIEWS.map((review) => (
            <View key={review.id} style={styles.reviewCard}>
              <Image source={{ uri: review.avatar }} style={styles.reviewAvatar} />
              <View style={styles.reviewBody}>
                <View style={styles.reviewHeaderRow}>
                  <Text style={styles.reviewAuthor}>{review.author}</Text>
                  <Stars rating={review.rating} />
                </View>
                <Text style={styles.reviewText}>{review.text}</Text>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.bookButton}
          onPress={() => navigation.navigate('Booking')}
        >
          <Text style={styles.bookButtonText}>{t('profile.bookButton')}</Text>
        </TouchableOpacity>
      </View>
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
    paddingBottom: 48,
  },
  headerWrap: {
    alignItems: 'center',
    marginBottom: AVATAR_SIZE / 2 + 12,
  },
  gradient: {
    width: '100%',
    height: 150,
  },
  backButton: {
    position: 'absolute',
    top: 54,
  },
  languageToggle: {
    position: 'absolute',
    top: 14,
  },
  verifiedBadge: {
    position: 'absolute',
    top: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
  },
  avatar: {
    position: 'absolute',
    top: 150 - AVATAR_SIZE / 2,
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: 4,
    borderColor: colors.white,
  },
  body: {
    paddingHorizontal: 24,
  },
  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    flexWrap: 'wrap',
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
  },
  dot: {
    color: colors.textSecondary,
  },
  meta: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  bio: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textPrimary,
    textAlign: 'center',
    marginTop: 14,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 22,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 14,
    paddingVertical: 16,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  section: {
    marginTop: 28,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  reviewCard: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  reviewAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginEnd: 12,
  },
  reviewBody: {
    flex: 1,
  },
  reviewHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  reviewAuthor: {
    fontWeight: '700',
    fontSize: 13,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 1,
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
    marginTop: 28,
  },
  bookButtonText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 16,
  },
});
