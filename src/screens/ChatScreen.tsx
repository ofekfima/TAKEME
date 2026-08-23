import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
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
import TextInput from '../components/TextInput';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../navigation/types';

const WALKER = {
  name: 'Maya Cohen',
  avatar: 'https://i.pravatar.cc/150?img=32',
};

type Message =
  | { id: string; from: 'walker' | 'me'; type: 'text'; text: string }
  | { id: string; from: 'walker' | 'me'; type: 'image'; uri: string };

const INITIAL_MESSAGES: Message[] = [
  { id: '1', from: 'walker', type: 'text', text: 'Hi! I just picked up Rocky, heading to the park 🐾' },
  { id: '2', from: 'me', type: 'text', text: 'Awesome, thank you! Let me know how it goes' },
  { id: '3', from: 'walker', type: 'image', uri: 'https://i.pravatar.cc/300?img=60' },
  { id: '4', from: 'walker', type: 'text', text: 'He is having a great time!' },
];

export default function ChatScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { t } = useTranslation();
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState('');

  const handleSend = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: String(Date.now()), from: 'me', type: 'text', text }]);
    setDraft('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <BackButton />
        <Image source={{ uri: WALKER.avatar }} style={styles.headerAvatar} />
        <View style={styles.headerInfo}>
          <Text style={styles.headerName} numberOfLines={1}>
            {WALKER.name}
          </Text>
          <View style={styles.statusRow}>
            <View style={styles.liveDot} />
            <Text style={styles.statusText} numberOfLines={1}>
              {t('chat.statusWalking', { dog: 'Rocky' })}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.locationButton}
          onPress={() => navigation.navigate('LiveTracking')}
        >
          <Ionicons name="location" size={20} color={colors.primary} />
        </TouchableOpacity>
        <LanguageToggle />
      </View>

      <ScrollView contentContainerStyle={styles.messages}>
        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.bubbleRow,
              message.from === 'me' ? styles.bubbleRowRight : styles.bubbleRowLeft,
            ]}
          >
            {message.type === 'text' ? (
              <View style={[styles.bubble, message.from === 'me' ? styles.bubbleMe : styles.bubbleThem]}>
                <Text style={message.from === 'me' ? styles.bubbleTextMe : styles.bubbleTextThem}>
                  {message.text}
                </Text>
              </View>
            ) : (
              <Image source={{ uri: message.uri }} style={styles.bubbleImage} />
            )}
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder={t('chat.messagePlaceholder')}
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Ionicons name="send" size={17} color={colors.white} />
        </TouchableOpacity>
      </View>
      <StatusBar style="auto" />
    </KeyboardAvoidingView>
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
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  headerInfo: {
    flex: 1,
    minWidth: 0,
  },
  headerName: {
    fontSize: 15,
    fontWeight: '700',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#22C55E',
  },
  statusText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  locationButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messages: {
    padding: 16,
    gap: 10,
  },
  bubbleRow: {
    flexDirection: 'row',
  },
  bubbleRowLeft: {
    justifyContent: 'flex-start',
  },
  bubbleRowRight: {
    justifyContent: 'flex-end',
  },
  bubble: {
    maxWidth: '75%',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  bubbleThem: {
    backgroundColor: colors.surface,
    borderBottomLeftRadius: 4,
  },
  bubbleMe: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  bubbleTextThem: {
    fontSize: 14,
    color: colors.textPrimary,
  },
  bubbleTextMe: {
    fontSize: 14,
    color: colors.white,
  },
  bubbleImage: {
    width: 180,
    height: 180,
    borderRadius: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  input: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 11,
    fontSize: 14,
  },
  sendButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
