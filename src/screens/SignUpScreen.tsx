import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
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

import Logo from '../components/Logo';
import Text from '../components/Text';
import TextInput from '../components/TextInput';
import { colors } from '../theme/colors';

type Role = 'owner' | 'walker';

export default function SignUpScreen() {
  const [role, setRole] = useState<Role>('owner');

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Logo />

        <Text style={styles.title}>welcome! let&apos;s get you walking</Text>

        <View style={styles.roleSwitch}>
          <TouchableOpacity
            style={[styles.roleButton, role === 'owner' && styles.roleButtonActive]}
            onPress={() => setRole('owner')}
          >
            <MaterialCommunityIcons
              name="paw"
              size={16}
              color={role === 'owner' ? colors.white : colors.textSecondary}
            />
            <Text style={[styles.roleButtonText, role === 'owner' && styles.roleButtonTextActive]}>
              i have a dog
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.roleButton, role === 'walker' && styles.roleButtonActive]}
            onPress={() => setRole('walker')}
          >
            <MaterialCommunityIcons
              name="walk"
              size={16}
              color={role === 'walker' ? colors.white : colors.textSecondary}
            />
            <Text
              style={[styles.roleButtonText, role === 'walker' && styles.roleButtonTextActive]}
            >
              i&apos;m a walker
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="jane@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password</Text>
          <TextInput style={styles.input} placeholder="••••••••" secureTextEntry />

          <TouchableOpacity style={styles.submitButton}>
            <Text style={styles.submitButtonText}>create account</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.loginRow}>
            <Text style={styles.loginText}>already have an account? </Text>
            <Text style={styles.loginLink}>log in</Text>
            <Ionicons name="chevron-forward" size={14} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </ScrollView>
      <StatusBar style="auto" />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.white,
  },
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 64,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    marginTop: 28,
    marginBottom: 28,
  },
  roleSwitch: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 4,
    marginBottom: 28,
  },
  roleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 11,
  },
  roleButtonActive: {
    backgroundColor: colors.primary,
  },
  roleButtonText: {
    fontWeight: '600',
    color: colors.textSecondary,
    fontSize: 13,
  },
  roleButtonTextActive: {
    color: colors.white,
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
