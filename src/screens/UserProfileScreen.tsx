import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useTranslation } from 'react-i18next';

import LanguageToggle from '../components/LanguageToggle';
import Text from '../components/Text';
import { useIsRTL } from '../i18n/rtl';
import { colors } from '../theme/colors';

const USER = {
  name: 'Noa Levi',
  joinedDate: 'March 2024',
  avatar: 'https://i.pravatar.cc/220?img=48',
};

const DOG = {
  name: 'Rocky',
  breed: 'Labrador',
  age: 2,
};

const MENU_ITEMS: { id: string; labelKey: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { id: 'bookings', labelKey: 'user.menuBookings', icon: 'calendar-outline' },
  { id: 'payments', labelKey: 'user.menuPayments', icon: 'card-outline' },
  { id: 'reviews', labelKey: 'user.menuReviews', icon: 'star-outline' },
  { id: 'notifications', labelKey: 'user.menuNotifications', icon: 'notifications-outline' },
  { id: 'settings', labelKey: 'user.menuSettings', icon: 'settings-outline' },
];

export default function UserProfileScreen() {
  const { t } = useTranslation();
  const isRTL = useIsRTL();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <LanguageToggle style={styles.languageToggle} />

      <View style={styles.header}>
        <Image source={{ uri: USER.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{USER.name}</Text>
        <Text style={styles.joined}>{t('user.memberSince', { date: USER.joinedDate })}</Text>
      </View>

      <View style={styles.dogCard}>
        <View style={styles.dogIconWrap}>
          <MaterialCommunityIcons name="dog" size={22} color={colors.primary} />
        </View>
        <View style={styles.dogInfo}>
          <Text style={styles.dogLabel}>{t('user.myDog')}</Text>
          <Text style={styles.dogName}>
            {DOG.name} · {DOG.breed}
          </Text>
          <Text style={styles.dogAge}>{t('user.dogAge', { age: DOG.age })}</Text>
        </View>
      </View>

      <View style={styles.menu}>
        {MENU_ITEMS.map((item) => (
          <TouchableOpacity key={item.id} style={styles.menuRow}>
            <View style={styles.menuIconWrap}>
              <Ionicons name={item.icon} size={18} color={colors.primary} />
            </View>
            <Text style={styles.menuLabel}>{t(item.labelKey)}</Text>
            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={18}
              color={colors.textSecondary}
            />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutButton}>
        <Ionicons name="log-out-outline" size={18} color={colors.textSecondary} />
        <Text style={styles.logoutText}>{t('user.logOut')}</Text>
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
  languageToggle: {
    alignSelf: 'flex-end',
    marginBottom: 12,
  },
  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  avatar: {
    width: 104,
    height: 104,
    borderRadius: 52,
    marginBottom: 14,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
  },
  joined: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
  dogCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 16,
    padding: 16,
    marginBottom: 28,
  },
  dogIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
    marginEnd: 14,
  },
  dogInfo: {
    flex: 1,
  },
  dogLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  dogName: {
    fontSize: 15,
    fontWeight: '700',
  },
  dogAge: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  menu: {
    borderRadius: 16,
    backgroundColor: colors.surfaceAlt,
    overflow: 'hidden',
    marginBottom: 28,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.white,
  },
  menuIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
    marginEnd: 12,
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});
