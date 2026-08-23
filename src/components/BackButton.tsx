import { Ionicons } from '@expo/vector-icons';
import type { StyleProp, ViewStyle } from 'react-native';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { useIsRTL } from '../i18n/rtl';
import { colors } from '../theme/colors';

type BackButtonProps = {
  tone?: 'light' | 'dark';
  style?: StyleProp<ViewStyle>;
};

export default function BackButton({ tone = 'dark', style }: BackButtonProps) {
  const navigation = useNavigation();
  const isRTL = useIsRTL();
  return (
    <TouchableOpacity
      style={[styles.button, tone === 'light' && styles.buttonLight, style]}
      onPress={() => navigation.goBack()}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <Ionicons
        name={isRTL ? 'chevron-forward' : 'chevron-back'}
        size={20}
        color={tone === 'light' ? colors.white : colors.textPrimary}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  buttonLight: {
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
});
