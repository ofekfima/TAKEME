import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useTranslation } from 'react-i18next';

import LanguageToggle from '../components/LanguageToggle';
import Logo from '../components/Logo';
import Text from '../components/Text';
import TextInput from '../components/TextInput';
import { colors } from '../theme/colors';

type Role = 'owner' | 'walker';

export default function SignUpScreen() {
  const { t } = useTranslation();
  const [role, setRole] = useState<Role>('owner');

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <LanguageToggle style={styles.languageToggle} />

          <Logo />

          <Text style={styles.title}>{t('auth.welcomeTitle')}</Text>
          <Text style={styles.subtitle}>{t('auth.welcomeSubtitle')}</Text>

          <View style={styles.roleSwitch}>
            <TouchableOpacity
              style={[styles.roleButton, role === 'owner' && styles.roleButtonActive]}
              onPress={() => setRole('owner')}
            >
              <MaterialCommunityIcons
                name="paw"
                size={16}
                color={role === 'owner' ? colors.primary : colors.textSecondary}
              />
              <Text
                style={[styles.roleButtonText, role === 'owner' && styles.roleButtonTextActive]}
              >
                {t('auth.roleOwner')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.roleButton, role === 'walker' && styles.roleButtonActive]}
              onPress={() => setRole('walker')}
            >
              <MaterialCommunityIcons
                name="walk"
                size={16}
                color={role === 'walker' ? colors.primary : colors.textSecondary}
              />
              <Text
                style={[styles.roleButtonText, role === 'walker' && styles.roleButtonTextActive]}
              >
                {t('auth.roleWalker')}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>{t('auth.emailLabel')}</Text>
            <TextInput
              style={styles.input}
              placeholder={t('auth.emailPlaceholder')}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.label}>{t('auth.passwordLabel')}</Text>
            <TextInput style={styles.input} placeholder="••••••••" secureTextEntry />

            <TouchableOpacity style={styles.submitButton}>
              <Text style={styles.submitButtonText}>{t('auth.createAccount')}</Text>
            </TouchableOpacity>

            <View style={styles.loginRow}>
              <Text style={styles.loginText}>{t('auth.hasAccount')}</Text>
              <TouchableOpacity>
                <Text style={styles.loginLink}>{t('auth.logIn')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
      <StatusBar style="auto" />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.pageBackground,
  },
  container: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 48,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 24,
    paddingTop: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  languageToggle: {
    alignSelf: 'flex-end',
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 24,
  },
  roleSwitch: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  roleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'transparent',
    backgroundColor: colors.surface,
  },
  roleButtonActive: {
    backgroundColor: colors.white,
    borderColor: colors.primary,
  },
  roleButtonText: {
    fontWeight: '600',
    color: colors.textSecondary,
    fontSize: 13,
  },
  roleButtonTextActive: {
    color: colors.primary,
  },
  form: {
    gap: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: 16,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 28,
  },
  submitButtonText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 16,
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },
  loginText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  loginLink: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 13,
  },
});
