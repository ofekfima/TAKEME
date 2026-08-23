import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import BackButton from '../components/BackButton';
import LanguageToggle from '../components/LanguageToggle';
import Text from '../components/Text';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../navigation/types';

const WALKER = {
  name: 'Maya Cohen',
  price: '₪45 / walk',
  distance: '0.4 km away',
  avatar: 'https://i.pravatar.cc/150?img=32',
};

const DOGS = [{ id: '1', name: 'Rocky' }];

const TIME_SLOTS = ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30'];

const DURATIONS = [
  { minutes: 30, price: 30 },
  { minutes: 60, price: 45 },
  { minutes: 90, price: 65 },
];

const SERVICE_FEE = 5;

function buildDates(dayNames: string[]) {
  const today = new Date();
  return Array.from({ length: 7 }).map((_, offset) => {
    const date = new Date(today);
    date.setDate(today.getDate() + offset);
    return { id: String(offset), day: dayNames[date.getDay()], number: date.getDate() };
  });
}

export default function BookingScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { t } = useTranslation();
  const dayNames = t('booking.days', { returnObjects: true }) as string[];
  const dates = useMemo(() => buildDates(dayNames), [dayNames]);

  const [selectedDog, setSelectedDog] = useState(DOGS[0].id);
  const [selectedDate, setSelectedDate] = useState(dates[0].id);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[0]);
  const [selectedDuration, setSelectedDuration] = useState(DURATIONS[1].minutes);

  const duration = DURATIONS.find((option) => option.minutes === selectedDuration) ?? DURATIONS[1];
  const total = duration.price + SERVICE_FEE;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BackButton />
        <Text style={styles.headerTitle}>{t('booking.headerTitle')}</Text>
        <LanguageToggle />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.walkerCard}>
          <Image source={{ uri: WALKER.avatar }} style={styles.walkerAvatar} />
          <View style={styles.walkerInfo}>
            <Text style={styles.walkerName}>{WALKER.name}</Text>
            <Text style={styles.walkerMeta}>
              {WALKER.price} · {WALKER.distance}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>{t('booking.whichDog')}</Text>
        <View style={styles.dogsRow}>
          {DOGS.map((dog) => (
            <TouchableOpacity
              key={dog.id}
              style={[styles.dogChip, selectedDog === dog.id && styles.dogChipActive]}
              onPress={() => setSelectedDog(dog.id)}
            >
              <MaterialCommunityIcons
                name="paw"
                size={14}
                color={selectedDog === dog.id ? colors.white : colors.textSecondary}
              />
              <Text
                style={[styles.dogChipText, selectedDog === dog.id && styles.dogChipTextActive]}
              >
                {dog.name}
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={styles.addDogButton}>
            <Ionicons name="add" size={18} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>{t('booking.pickDate')}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.datesRow}>
          {dates.map((date) => (
            <TouchableOpacity
              key={date.id}
              style={[styles.dateChip, selectedDate === date.id && styles.dateChipActive]}
              onPress={() => setSelectedDate(date.id)}
            >
              <Text
                style={[
                  styles.dateChipDay,
                  selectedDate === date.id && styles.dateChipTextActive,
                ]}
              >
                {date.day}
              </Text>
              <Text
                style={[
                  styles.dateChipNumber,
                  selectedDate === date.id && styles.dateChipTextActive,
                ]}
              >
                {date.number}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>{t('booking.pickTime')}</Text>
        <View style={styles.grid}>
          {TIME_SLOTS.map((time) => (
            <TouchableOpacity
              key={time}
              style={[styles.gridItem, selectedTime === time && styles.gridItemActive]}
              onPress={() => setSelectedTime(time)}
            >
              <Text
                style={[styles.gridItemText, selectedTime === time && styles.gridItemTextActive]}
              >
                {time}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>{t('booking.duration')}</Text>
        <View style={styles.grid}>
          {DURATIONS.map((option) => (
            <TouchableOpacity
              key={option.minutes}
              style={[
                styles.gridItem,
                styles.durationItem,
                selectedDuration === option.minutes && styles.gridItemActive,
              ]}
              onPress={() => setSelectedDuration(option.minutes)}
            >
              <Text
                style={[
                  styles.gridItemText,
                  selectedDuration === option.minutes && styles.gridItemTextActive,
                ]}
              >
                {t('booking.durationLabel', { minutes: option.minutes })}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.priceBreakdown}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>{t('booking.walkPrice')}</Text>
            <Text style={styles.priceValue}>₪{duration.price}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>{t('booking.serviceFee')}</Text>
            <Text style={styles.priceValue}>₪{SERVICE_FEE}</Text>
          </View>
          <View style={[styles.priceRow, styles.priceTotalRow]}>
            <Text style={styles.priceTotalLabel}>{t('booking.total')}</Text>
            <Text style={styles.priceTotalValue}>₪{total}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.confirmButton}
          onPress={() => navigation.navigate('Chat')}
        >
          <Text style={styles.confirmButtonText}>{t('booking.confirmButton')}</Text>
        </TouchableOpacity>
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  content: {
    padding: 20,
    paddingBottom: 48,
  },
  walkerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 14,
    padding: 12,
    marginBottom: 24,
  },
  walkerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginEnd: 12,
  },
  walkerInfo: {
    flex: 1,
  },
  walkerName: {
    fontSize: 15,
    fontWeight: '700',
  },
  walkerMeta: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 10,
  },
  dogsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 24,
  },
  dogChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  dogChipActive: {
    backgroundColor: colors.primary,
  },
  dogChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  dogChipTextActive: {
    color: colors.white,
  },
  addDogButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  datesRow: {
    marginBottom: 24,
  },
  dateChip: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    width: 54,
    paddingVertical: 10,
    marginEnd: 10,
  },
  dateChipActive: {
    backgroundColor: colors.primary,
  },
  dateChipDay: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  dateChipNumber: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 2,
    color: colors.textPrimary,
  },
  dateChipTextActive: {
    color: colors.white,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  gridItem: {
    width: '31%',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: colors.surface,
  },
  durationItem: {
    width: '31%',
  },
  gridItemActive: {
    backgroundColor: colors.primary,
  },
  gridItemText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  gridItemTextActive: {
    color: colors.white,
  },
  priceBreakdown: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  priceValue: {
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  priceTotalRow: {
    marginTop: 6,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginBottom: 0,
  },
  priceTotalLabel: {
    fontSize: 15,
    fontWeight: '700',
  },
  priceTotalValue: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
  confirmButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 16,
  },
});
