import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import Text from './Text';
import { colors } from '../theme/colors';

type LogoProps = {
  withSlogan?: boolean;
};

export default function Logo({ withSlogan = true }: LogoProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.badge}>
        <MaterialCommunityIcons name="paw" size={24} color={colors.white} />
      </View>
      <Text style={styles.wordmark}>takeme</Text>
      {withSlogan && <Text style={styles.slogan}>{t('logo.slogan')}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  badge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.logoPurple,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  wordmark: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  slogan: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
});
