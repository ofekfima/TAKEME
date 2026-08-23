import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, TouchableOpacity } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { useTranslation } from 'react-i18next';

import Text from './Text';
import { applyLanguage, reloadApp } from '../i18n/language';
import { colors } from '../theme/colors';

type LanguageToggleProps = {
  style?: StyleProp<ViewStyle>;
  tone?: 'light' | 'dark';
};

export default function LanguageToggle({ style, tone = 'dark' }: LanguageToggleProps) {
  const { i18n } = useTranslation();
  const current = i18n.language === 'he' ? 'he' : 'en';

  const handlePress = async () => {
    const next = current === 'en' ? 'he' : 'en';
    const needsReload = await applyLanguage(next);
    if (needsReload) reloadApp();
  };

  return (
    <TouchableOpacity
      style={[styles.button, tone === 'light' && styles.buttonLight, style]}
      onPress={handlePress}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <Ionicons
        name="globe-outline"
        size={13}
        color={tone === 'light' ? colors.white : colors.textPrimary}
      />
      <Text style={[styles.label, tone === 'light' && styles.labelLight]}>
        {current === 'he' ? 'עב' : 'EN'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  buttonLight: {
    backgroundColor: 'rgba(255,255,255,0.35)',
    borderColor: 'rgba(255,255,255,0.6)',
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  labelLight: {
    color: colors.white,
  },
});
