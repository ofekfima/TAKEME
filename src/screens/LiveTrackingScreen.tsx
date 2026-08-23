import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef } from 'react';
import { Animated, Easing, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import BackButton from '../components/BackButton';
import LanguageToggle from '../components/LanguageToggle';
import MapBackground from '../components/MapBackground';
import Text from '../components/Text';
import { edgeStyle, useIsRTL } from '../i18n/rtl';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../navigation/types';

const WALKER = {
  name: 'Maya Cohen',
  avatar: 'https://i.pravatar.cc/150?img=32',
};

const ROUTE_DOTS: { top: ViewStyle['top']; left: ViewStyle['left'] }[] = [
  { top: '70%', left: '20%' },
  { top: '62%', left: '28%' },
  { top: '54%', left: '34%' },
  { top: '46%', left: '38%' },
  { top: '38%', left: '46%' },
  { top: '32%', left: '54%' },
];

const CURRENT_POSITION: { top: ViewStyle['top']; left: ViewStyle['left'] } = {
  top: '26%',
  left: '60%',
};

function LiveBadge({ isRTL }: { isRTL: boolean }) {
  const { t } = useTranslation();
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(pulse, {
        toValue: 1,
        duration: 1400,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 2.2] });
  const opacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.6, 0] });

  return (
    <View style={[styles.liveBadge, edgeStyle(isRTL, 'end', 20)]}>
      <View style={styles.liveDotWrap}>
        <Animated.View style={[styles.livePulse, { transform: [{ scale }], opacity }]} />
        <View style={styles.liveDot} />
      </View>
      <Text style={styles.liveText}>{t('tracking.liveBadge', { minutes: 12 })}</Text>
    </View>
  );
}

export default function LiveTrackingScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { t } = useTranslation();
  const isRTL = useIsRTL();

  return (
    <View style={styles.container}>
      <MapBackground style={styles.map}>
        <BackButton tone="light" style={[styles.backButton, edgeStyle(isRTL, 'start', 20)]} />
        <LanguageToggle
          tone="light"
          style={[styles.languageToggle, edgeStyle(isRTL, 'end', 20)]}
        />
        <LiveBadge isRTL={isRTL} />

        {ROUTE_DOTS.map((dot, index) => (
          <View key={index} style={[styles.routeDot, { top: dot.top, left: dot.left }]} />
        ))}

        <View style={[styles.walkerMarker, { top: CURRENT_POSITION.top, left: CURRENT_POSITION.left }]}>
          <View style={styles.walkerMarkerHalo} />
          <Image source={{ uri: WALKER.avatar }} style={styles.walkerMarkerAvatar} />
        </View>
      </MapBackground>

      <View style={styles.card}>
        <View style={styles.cardTopRow}>
          <Image source={{ uri: WALKER.avatar }} style={styles.cardAvatar} />
          <View style={styles.cardInfo}>
            <Text style={styles.cardName}>{WALKER.name}</Text>
            <Text style={styles.cardAction}>{t('tracking.walkingAction', { dog: 'Rocky' })}</Text>
            <Text style={styles.cardDistance}>
              {t('tracking.distanceCovered', { distance: '1.2 km' })}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.chatButton}
            onPress={() => navigation.navigate('Chat')}
          >
            <Ionicons name="chatbubble-ellipses" size={20} color={colors.white} />
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>18 min</Text>
            <Text style={styles.statLabel}>{t('tracking.statElapsed')}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>12 min</Text>
            <Text style={styles.statLabel}>{t('tracking.statRemaining')}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>1.2 km</Text>
            <Text style={styles.statLabel}>{t('tracking.statDistance')}</Text>
          </View>
        </View>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  map: {
    height: '52%',
  },
  backButton: {
    position: 'absolute',
    top: 56,
  },
  languageToggle: {
    position: 'absolute',
    top: 14,
  },
  liveBadge: {
    position: 'absolute',
    top: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  liveDotWrap: {
    width: 10,
    height: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  livePulse: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#22C55E',
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#22C55E',
  },
  liveText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  routeDot: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  walkerMarker: {
    position: 'absolute',
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  walkerMarkerHalo: {
    position: 'absolute',
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.map.userHalo,
  },
  walkerMarkerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  card: {
    flex: 1,
    padding: 20,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginEnd: 12,
  },
  cardInfo: {
    flex: 1,
  },
  cardName: {
    fontSize: 15,
    fontWeight: '700',
  },
  cardAction: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 1,
  },
  cardDistance: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  chatButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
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
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 4,
  },
});
