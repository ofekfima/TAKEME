import { Text as RNText, StyleSheet } from 'react-native';
import type { TextProps, TextStyle } from 'react-native';

function resolveFontFamily(fontWeight?: TextStyle['fontWeight']) {
  if (fontWeight === '600' || fontWeight === '700' || fontWeight === 'bold') {
    return 'DMSans_600SemiBold';
  }
  return 'DMSans_400Regular';
}

export default function Text({ style, ...rest }: TextProps) {
  const flat = StyleSheet.flatten(style) as TextStyle | undefined;
  const fontFamily = resolveFontFamily(flat?.fontWeight);

  return <RNText style={[{ fontFamily }, style, styles.neutralizeWeight]} {...rest} />;
}

const styles = StyleSheet.create({
  neutralizeWeight: {
    fontWeight: 'normal',
  },
});
