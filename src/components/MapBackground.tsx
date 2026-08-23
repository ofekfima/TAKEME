import type { PropsWithChildren } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { StyleSheet, View } from 'react-native';

import { colors } from '../theme/colors';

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

type MapBackgroundProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
}>;

export default function MapBackground({ style, children }: MapBackgroundProps) {
  return (
    <View style={[styles.map, style]}>
      {ROADS.map((road, index) => (
        <View key={`road-${index}`} style={[styles.road, road]} />
      ))}
      {BUILDINGS.map((building, index) => (
        <View key={`building-${index}`} style={[styles.building, building]} />
      ))}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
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
});
