import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Phone,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowRight,
  Check,
} from 'lucide-react-native';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { UserProfile } from '../../types/user';
import DemoFarmerSelector from './DemoFarmerSelector';

interface FarmerLoginFormProps {
  identifier: string;
  password: string;
  rememberMe: boolean;
  loading: boolean;
  onChangeIdentifier: (val: string) => void;
  onChangePassword: (val: string) => void;
  onToggleRememberMe: () => void;
  onPressForgotPassword: () => void;
  onSubmit: () => void;
  onSelectDemoUser: (user: UserProfile) => void;
}

export default function FarmerLoginForm({
  identifier,
  password,
  rememberMe,
  loading,
  onChangeIdentifier,
  onChangePassword,
  onToggleRememberMe,
  onPressForgotPassword,
  onSubmit,
  onSelectDemoUser,
}: FarmerLoginFormProps) {
  const { theme, themeMode } = useTheme();
  const { t } = useLanguage();
  const isDark = themeMode === 'DARK';

  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<'id' | 'pw' | null>(null);

  const trimmedId = identifier.trim();
  const isValidMobile = /^[6-9]\d{9}$/.test(trimmedId.replace(/\D/g, '').slice(-10)) && trimmedId.replace(/\D/g, '').length === 10;
  const isValidStorageId = /^SC-\d{3,}$/i.test(trimmedId) || /^usr-\d+$/i.test(trimmedId);
  const isIdentifierValid = isValidMobile || isValidStorageId;

  return (
    <View style={styles.container}>
      {/* Field 1: Mobile Number or Storage ID */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: theme.textPrimary }]}>
          {t('mobileOrStorageId' as any, 'Mobile Number or Storage ID')}
        </Text>
        <View
          style={[
            styles.inputWrapper,
            {
              backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
              borderColor:
                focusedField === 'id'
                  ? '#16A34A'
                  : isIdentifierValid
                  ? '#22C55E'
                  : isDark
                  ? '#334155'
                  : '#CBD5E1',
            },
          ]}
        >
          <Phone size={17} color={isIdentifierValid ? '#16A34A' : theme.textMuted} strokeWidth={2.2} />
          <TextInput
            style={[styles.input, { color: theme.textPrimary }]}
            placeholder={t('mobileOrStorageIdPlaceholder' as any, 'Enter Mobile Number or Storage ID')}
            placeholderTextColor={theme.textMuted}
            value={identifier}
            onChangeText={onChangeIdentifier}
            onFocus={() => setFocusedField('id')}
            onBlur={() => setFocusedField(null)}
            autoCapitalize="characters"
            editable={!loading}
            accessibilityLabel="Mobile Number or Storage ID"
          />
          {isIdentifierValid && <CheckCircle2 size={17} color="#16A34A" strokeWidth={2.3} />}
        </View>
      </View>

      {/* Field 2: Password / PIN */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: theme.textPrimary }]}>
          {t('enterPassword' as any, 'Password / PIN')}
        </Text>
        <View
          style={[
            styles.inputWrapper,
            {
              backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
              borderColor:
                focusedField === 'pw'
                  ? '#16A34A'
                  : isDark
                  ? '#334155'
                  : '#CBD5E1',
            },
          ]}
        >
          <Lock size={17} color={theme.textMuted} strokeWidth={2.2} />
          <TextInput
            style={[styles.input, { color: theme.textPrimary }]}
            placeholder={t('passwordPlaceholder' as any, 'Enter your Password or PIN')}
            placeholderTextColor={theme.textMuted}
            value={password}
            onChangeText={onChangePassword}
            onFocus={() => setFocusedField('pw')}
            onBlur={() => setFocusedField(null)}
            secureTextEntry={!showPassword}
            editable={!loading}
            accessibilityLabel="Password or PIN"
          />
          <TouchableOpacity
            onPress={() => setShowPassword((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
            style={styles.eyeButton}
          >
            {showPassword ? (
              <EyeOff size={17} color={theme.textMuted} strokeWidth={2.2} />
            ) : (
              <Eye size={17} color={theme.textMuted} strokeWidth={2.2} />
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Remember Me & Forgot Password Row */}
      <View style={styles.optionsRow}>
        <TouchableOpacity
          onPress={onToggleRememberMe}
          activeOpacity={0.75}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: rememberMe }}
          style={styles.rememberRow}
        >
          <View
            style={[
              styles.checkbox,
              {
                backgroundColor: rememberMe ? '#16A34A' : 'transparent',
                borderColor: rememberMe ? '#16A34A' : isDark ? '#475569' : '#94A3B8',
              },
            ]}
          >
            {rememberMe && <Check size={12} color="#FFFFFF" strokeWidth={3} />}
          </View>
          <Text style={[styles.rememberText, { color: theme.textSecondary }]}>Remember me</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onPressForgotPassword}
          activeOpacity={0.75}
          accessibilityRole="button"
          accessibilityLabel="Forgot Password"
        >
          <Text style={[styles.forgotText, { color: isDark ? '#38BDF8' : '#16A34A' }]}>
            Forgot Password?
          </Text>
        </TouchableOpacity>
      </View>

      {/* Primary Login Button (Green-to-Blue Gradient) */}
      <TouchableOpacity
        onPress={onSubmit}
        disabled={loading}
        activeOpacity={0.88}
        accessibilityRole="button"
        accessibilityLabel="Login to Chamber"
        style={[styles.submitWrapper, loading && styles.submitDisabled]}
      >
        <LinearGradient
          colors={['#16A34A', '#0D9488', '#1D4ED8']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.submitGradient}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <View style={styles.submitContent}>
              <Text style={styles.submitText}>
                {t('signInBtn' as any, 'Login to Chamber').replace('→', '').trim()}
              </Text>
              <ArrowRight size={17} color="#FFFFFF" strokeWidth={2.5} />
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>

      {/* Quick Demo Farmers */}
      <DemoFarmerSelector
        selectedIdentifier={identifier}
        onSelectDemo={onSelectDemoUser}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  fieldGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 12.5,
    fontWeight: '700',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 13,
    height: 46,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    height: '100%',
  },
  eyeButton: {
    padding: 4,
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
    marginBottom: 14,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 5,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rememberText: {
    fontSize: 12.5,
    fontWeight: '500',
  },
  forgotText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  submitWrapper: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },
  submitDisabled: {
    opacity: 0.72,
  },
  submitGradient: {
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
});
