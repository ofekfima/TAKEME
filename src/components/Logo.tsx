import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import Text from './Text';
import { colors } from '../theme/colors';

type LogoProps = {
  withSlogan?: boolean;
};

export default function Logo({ withSlogan = true }: LogoProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.pinWrap}>
          <Ionicons name="location" size={40} color={colors.logoPurple} />
          <MaterialCommunityIcons
            name="paw"
            size={14}
            color={colors.white}
            style={styles.paw}
          />
        </View>
        <Text style={styles.wordmark}>takeme</Text>
      </View>
      {withSlogan && <Text style={styles.slogan}>find a dog walker nearby</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pinWrap: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  paw: {
    position: 'absolute',
    top: 8,
  },
  wordmark: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    marginLeft: 4,
  },
  slogan: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
});
