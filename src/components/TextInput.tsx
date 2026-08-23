import { TextInput as RNTextInput } from 'react-native';
import type { TextInputProps } from 'react-native';

export default function TextInput({ style, ...rest }: TextInputProps) {
  return <RNTextInput style={[{ fontFamily: 'DMSans_400Regular' }, style]} {...rest} />;
}
