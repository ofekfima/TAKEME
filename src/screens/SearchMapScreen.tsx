import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import LanguageToggle from '../components/LanguageToggle';
import MapBackground from '../components/MapBackground';
import Text from '../components/Text';
import TextInput from '../components/TextInput';
import { edgeStyle, useIsRTL } from '../i18n/rtl';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../navigation/types';

const SELECTED_WALKER = {
  name: 'Maya Cohen',
  distance: '0.4 km away',
  price: '₪45 / walk',
  rating: '4.9',
  avatar: 'https://i.pravatar.cc/150?img=32',
};

const WALKER_PINS: { id: string; top: ViewStyle['top']; left: ViewStyle['left']; avatar: string }[] = [
  { id: '1', top: '22%', left: '22%', avatar: 'https://i.pravatar.cc/150?img=32' },
  { id: '2', top: '38%', left: '68%', avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: '3', top: '58%', left: '30%', avatar: 'https://i.pravatar.cc/150?img=47' },
];

export default function SearchMapScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { t } = useTranslation();
  const isRTL = useIsRTL();

  return (
    <View style={styles.container}>
      <MapBackground style={styles.map}>
        <LanguageToggle style={[styles.languageToggle, edgeStyle(isRTL, 'end', 16)]} />

        <View style={styles.userLocation}>
          <View style={styles.userHalo} />
          <View style={styles.userDot} />
        </View>

        {WALKER_PINS.map((pin) => (
          <TouchableOpacity
            key={pin.id}
            style={[styles.walkerPin, { top: pin.top, left: pin.left }]}
            onPress={() => navigation.navigate('WalkerProfile')}
          >
            <View style={styles.walkerPinAvatarWrap}>
              <Image source={{ uri: pin.avatar }} style={styles.walkerPinAvatar} />
            </View>
            <View style={styles.walkerPinTail} />
          </TouchableOpacity>
        ))}

        <View style={[styles.zoomControls, edgeStyle(isRTL, 'end', 16)]}>
          <TouchableOpacity style={styles.zoomButton}>
            <Ionicons name="add" size={20} color={colors.textPrimary} />
          </TouchableOpacity>
          <View style={styles.zoomDivider} />
          <TouchableOpacity style={styles.zoomButton}>
            <Ionicons name="remove" size={20} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </MapBackground>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={colors.textSecondary} />
        <TextInput style={styles.searchInput} placeholder={t('search.placeholder')} />
      </View>

      <TouchableOpacity style={styles.sheet} onPress={() => navigation.navigate('WalkerProfile')}>
        <View style={styles.sheetHandle} />
        <View style={styles.sheetContent}>
          <Image source={{ uri: SELECTED_WALKER.avatar }} style={styles.sheetAvatar} />
          <View style={styles.sheetInfo}>
            <Text style={styles.sheetName}>{SELECTED_WALKER.name}</Text>
            <Text style={styles.sheetMeta}>
              {SELECTED_WALKER.distance} · {SELECTED_WALKER.price}
            </Text>
            <View style={styles.sheetRatingRow}>
              <Ionicons name="star" size={14} color={colors.star} />
              <Text style={styles.sheetRating}>{SELECTED_WALKER.rating}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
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
    height: '56%',
  },
  languageToggle: {
    position: 'absolute',
    top: 56,
  },
  userLocation: {
    position: 'absolute',
    top: '48%',
    left: '48%',
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userHalo: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.map.userHalo,
  },
  userDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.white,
  },
  walkerPin: {
    position: 'absolute',
    alignItems: 'center',
  },
  walkerPinAvatarWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: colors.primary,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  walkerPinAvatar: {
    width: '100%',
    height: '100%',
  },
  walkerPinTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: colors.primary,
    marginTop: -1,
    alignSelf: 'center',
  },
  zoomControls: {
    position: 'absolute',
    bottom: 16,
    backgroundColor: colors.white,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  zoomButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoomDivider: {
    height: 1,
    backgroundColor: colors.divider,
  },
  searchBar: {
    position: 'absolute',
    top: 104,
    start: 16,
    end: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.white,
    borderRadius: 28,
    paddingHorizontal: 18,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  sheet: {
    flex: 1,
    padding: 20,
    paddingTop: 12,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: 16,
  },
  sheetContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sheetAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginEnd: 14,
  },
  sheetInfo: {
    flex: 1,
  },
  sheetName: {
    fontSize: 16,
    fontWeight: '700',
  },
  sheetMeta: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 3,
  },
  sheetRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  sheetRating: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});
