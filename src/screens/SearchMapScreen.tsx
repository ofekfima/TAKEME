import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { colors } from '../theme/colors';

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

const ROADS: ViewStyle[] = [
  { top: '18%', left: 0, right: 0, height: 10 },
  { top: '46%', left: 0, right: 0, height: 14 },
  { top: '74%', left: 0, right: 0, height: 8 },
  { top: 0, bottom: 0, left: '30%', width: 12 },
  { top: 0, bottom: 0, left: '66%', width: 10 },
];

const BUILDINGS: ViewStyle[] = [
  { top: '6%', left: '8%', width: 46, height: 30 },
  { top: '6%', left: '42%', width: 60, height: 22 },
  { top: '26%', left: '76%', width: 40, height: 34 },
  { top: '52%', left: '10%', width: 36, height: 40 },
  { top: '58%', left: '46%', width: 50, height: 26 },
  { top: '80%', left: '74%', width: 44, height: 28 },
  { top: '4%', left: '78%', width: 30, height: 24 },
];

export default function SearchMapScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.map}>
        {ROADS.map((road, index) => (
          <View key={`road-${index}`} style={[styles.road, road]} />
        ))}
        {BUILDINGS.map((building, index) => (
          <View key={`building-${index}`} style={[styles.building, building]} />
        ))}

        <View style={styles.userLocation}>
          <View style={styles.userHalo} />
          <View style={styles.userDot} />
        </View>

        {WALKER_PINS.map((pin) => (
          <View key={pin.id} style={[styles.walkerPin, { top: pin.top, left: pin.left }]}>
            <View style={styles.walkerPinAvatarWrap}>
              <Image source={{ uri: pin.avatar }} style={styles.walkerPinAvatar} />
            </View>
            <View style={styles.walkerPinTail} />
          </View>
        ))}

        <View style={styles.zoomControls}>
          <TouchableOpacity style={styles.zoomButton}>
            <Ionicons name="add" size={20} color={colors.textPrimary} />
          </TouchableOpacity>
          <View style={styles.zoomDivider} />
          <TouchableOpacity style={styles.zoomButton}>
            <Ionicons name="remove" size={20} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={colors.textSecondary} />
        <TextInput style={styles.searchInput} placeholder="Search for a dog walker nearby" />
      </View>

      <View style={styles.sheet}>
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
    height: '56%',
    backgroundColor: colors.map.background,
    overflow: 'hidden',
  },
  road: {
    position: 'absolute',
    backgroundColor: colors.map.road,
  },
  building: {
    position: 'absolute',
    backgroundColor: colors.map.building,
    borderRadius: 3,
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
  },
  zoomControls: {
    position: 'absolute',
    bottom: 16,
    right: 16,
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
    top: 56,
    left: 16,
    right: 16,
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
    marginRight: 14,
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
