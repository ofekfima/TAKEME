import { StatusBar } from 'expo-status-bar';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function SignUpScreen() {
  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>TakeMe</Text>
        <Text style={styles.subtitle}>Connect dog owners with trusted dog walkers</Text>

        <View style={styles.roleSwitch}>
          <TouchableOpacity style={[styles.roleButton, styles.roleButtonActive]}>
            <Text style={[styles.roleButtonText, styles.roleButtonTextActive]}>Dog Owner</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.roleButton}>
            <Text style={styles.roleButtonText}>Dog Walker</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Full name</Text>
          <TextInput style={styles.input} placeholder="Jane Doe" />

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
            <Text style={styles.submitButtonText}>Create account</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.loginLink}>Already have an account? Log in</Text>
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
    backgroundColor: '#fff',
  },
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 72,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2E7D32',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#6b6b6b',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 32,
  },
  roleSwitch: {
    flexDirection: 'row',
    backgroundColor: '#F1F3F1',
    borderRadius: 12,
    padding: 4,
    marginBottom: 32,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  roleButtonActive: {
    backgroundColor: '#2E7D32',
  },
  roleButtonText: {
    fontWeight: '600',
    color: '#6b6b6b',
  },
  roleButtonTextActive: {
    color: '#fff',
  },
  form: {
    gap: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3a3a3a',
    marginTop: 16,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  submitButton: {
    backgroundColor: '#2E7D32',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 28,
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  loginLink: {
    textAlign: 'center',
    color: '#2E7D32',
    marginTop: 18,
    fontWeight: '500',
  },
});
