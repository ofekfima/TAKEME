import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { colors } from '../theme/colors';

const NEARBY_WALKERS = [
  { id: '1', name: 'Maya Cohen', distance: '0.4 km', rating: '4.9' },
  { id: '2', name: 'Noam Levi', distance: '0.7 km', rating: '4.8' },
  { id: '3', name: 'Tal Bar', distance: '1.2 km', rating: '5.0' },
];

export default function SearchMapScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.map}>
        <Text style={styles.mapLabel}>Map placeholder</Text>
        <View style={[styles.pin, { top: '30%', left: '25%' }]} />
        <View style={[styles.pin, { top: '50%', left: '60%' }]} />
        <View style={[styles.pin, styles.pinYou, { top: '65%', left: '40%' }]} />
      </View>

      <View style={styles.searchBar}>
        <TextInput style={styles.searchInput} placeholder="Search for a dog walker nearby" />
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterButtonText}>Filters</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sheet}>
        <Text style={styles.sheetTitle}>Dog walkers near you</Text>
        <ScrollView showsVerticalScrollIndicator={false}>
          {NEARBY_WALKERS.map((walker) => (
            <TouchableOpacity key={walker.id} style={styles.walkerRow}>
              <View style={styles.avatar} />
              <View style={styles.walkerInfo}>
                <Text style={styles.walkerName}>{walker.name}</Text>
                <Text style={styles.walkerMeta}>
                  {walker.distance} away · ★ {walker.rating}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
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
    height: '55%',
    backgroundColor: colors.primaryTint,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapLabel: {
    color: colors.textSecondary,
    fontWeight: '600',
  },
  pin: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.white,
  },
  pinYou: {
    backgroundColor: colors.accent,
  },
  searchBar: {
    position: 'absolute',
    top: 60,
    left: 16,
    right: 16,
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 6,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 12,
    fontSize: 14,
  },
  filterButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  filterButtonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 13,
  },
  sheet: {
    flex: 1,
    padding: 20,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  walkerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primaryTint,
    marginRight: 12,
  },
  walkerInfo: {
    flex: 1,
  },
  walkerName: {
    fontSize: 15,
    fontWeight: '600',
  },
  walkerMeta: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
