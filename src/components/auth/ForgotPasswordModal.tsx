import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ActivityIndicator,
  TouchableWithoutFeedback,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Phone, Lock, ShieldCheck, X, CheckCircle2, Eye, EyeOff } from 'lucide-react-native';
import { useTheme } from '../../theme/ThemeContext';
import { OtpService } from '../../services/otpService';
import { findUserByPhone, updateUserPassword, isDemoEnvironment } from '../../data/mockUsers';

interface ForgotPasswordModalProps {
  visible: boolean;
  onClose: () => void;
  onResetSuccess: (mobile: string) => void;
}

export default function ForgotPasswordModal({
  visible,
  onClose,
  onResetSuccess,
}: ForgotPasswordModalProps) {
  const { theme, themeMode } = useTheme();
  const isDark = themeMode === 'DARK';

  const [step, setStep] = useState<'PHONE' | 'OTP' | 'RESET' | 'DONE'>('PHONE');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [otpToken, setOtpToken] = useState<string | null>(null);
  const [devHintOtp, setDevHintOtp] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPw, setShowNewPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetModalState = () => {
    setStep('PHONE');
    setMobile('');
    setOtp('');
    setOtpToken(null);
    setDevHintOtp(null);
    setNewPassword('');
    setConfirmPassword('');
    setError(null);
    setLoading(false);
  };

  const handleClose = () => {
    resetModalState();
    onClose();
  };

  const handleSendOtp = async () => {
    const clean = OtpService.normalizePhoneNumber(mobile);
    if (!OtpService.isValidPhone(clean)) {
      setError('Please enter a valid 10-digit registered mobile number.');
      return;
    }

    const user = findUserByPhone(clean);
    if (!user) {
      setError('This mobile number is not registered with OJAS.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber: clean, purpose: 'SECURITY' }),
      });
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await response.json();
        setLoading(false);
        if (!response.ok || !data.success) {
          setError(data.error || 'Unable to send verification OTP.');
          return;
        }
        setOtpToken(data.otpToken || null);
        if (data.devOtp) setDevHintOtp(data.devOtp);
        setStep('OTP');
        return;
      }
      throw new Error('OTP API unavailable');
    } catch {
      const res = await OtpService.sendOtp(clean, 'SECURITY');
      setLoading(false);

      if (!res.success) {
        setError(res.message || 'Unable to send verification OTP.');
        return;
      }

      if (isDemoEnvironment() && res.devOtp) {
        setDevHintOtp(res.devOtp);
      }
      setStep('OTP');
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.trim().length < 4) {
      setError('Please enter the 6-digit verification OTP.');
      return;
    }

    setLoading(true);
    setError(null);

    if (otpToken) {
      try {
        const response = await fetch('/api/verify-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phoneNumber: mobile, otp: otp.trim(), otpToken }),
        });
        const data = await response.json();
        setLoading(false);
        if (!response.ok || !data.success) {
          setError(data.error || 'Invalid OTP. Please check and try again.');
          return;
        }
        setStep('RESET');
        return;
      } catch {
        setLoading(false);
        setError('Unable to verify OTP right now. Please try again.');
        return;
      }
    }

    const res = await OtpService.verifyOtp(mobile, otp.trim(), 'SECURITY');
    setLoading(false);

    if (!res.success) {
      setError(res.message || 'Invalid OTP. Please check and try again.');
      return;
    }

    setStep('RESET');
  };

  const handleResetPassword = () => {
    if (newPassword.trim().length < 4) {
      setError('New password / PIN must be at least 4 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match. Please re-enter.');
      return;
    }

    const updated = updateUserPassword(mobile, newPassword);
    if (!updated) {
      setError('Account not found. Unable to update password.');
      return;
    }

    setError(null);
    setStep('DONE');
  };

  const inputBg = isDark ? '#0F172A' : '#F8FAFC';
  const inputBorder = isDark ? '#334155' : '#CBD5E1';

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
      <TouchableWithoutFeedback onPress={handleClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View
              style={[
                styles.card,
                {
                  backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                  borderColor: isDark ? '#334155' : '#E2E8F0',
                },
              ]}
            >
              {/* Header */}
              <View style={styles.header}>
                <View style={styles.titleRow}>
                  <View style={[styles.iconBadge, { backgroundColor: isDark ? '#064E3B' : '#DCFCE7' }]}>
                    <ShieldCheck size={18} color="#16A34A" />
                  </View>
                  <View>
                    <Text style={[styles.title, { color: theme.textPrimary }]}>Reset Password</Text>
                    <Text style={[styles.subtitle, { color: theme.textMuted }]}>
                      Recover access to your OJAS chamber
                    </Text>
                  </View>
                </View>
                <TouchableOpacity onPress={handleClose} accessibilityLabel="Close modal">
                  <X size={18} color={theme.textMuted} />
                </TouchableOpacity>
              </View>

              {/* Error Banner */}
              {error && (
                <View style={[styles.errorBox, { backgroundColor: theme.dangerLight, borderColor: theme.danger }]}>
                  <Text style={[styles.errorText, { color: theme.danger }]}>{error}</Text>
                </View>
              )}

              {/* Step 1: Mobile Input */}
              {step === 'PHONE' && (
                <View style={styles.body}>
                  <Text style={[styles.label, { color: theme.textPrimary }]}>
                    Registered Mobile Number
                  </Text>
                  <View style={[styles.inputWrapper, { backgroundColor: inputBg, borderColor: inputBorder }]}>
                    <Phone size={16} color="#16A34A" />
                    <Text style={[styles.prefix, { color: theme.textMuted }]}>+91</Text>
                    <TextInput
                      style={[styles.input, { color: theme.textPrimary }]}
                      placeholder="10-digit mobile number"
                      placeholderTextColor={theme.textMuted}
                      keyboardType="phone-pad"
                      maxLength={10}
                      value={mobile}
                      onChangeText={(v) => {
                        setMobile(v.replace(/\D/g, ''));
                        setError(null);
                      }}
                    />
                  </View>

                  <TouchableOpacity onPress={handleSendOtp} disabled={loading} style={styles.btnWrap}>
                    <LinearGradient colors={['#16A34A', '#1D4ED8']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.btnGrad}>
                      {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.btnText}>Send Verification OTP</Text>}
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              )}

              {/* Step 2: OTP Verification */}
              {step === 'OTP' && (
                <View style={styles.body}>
                  <Text style={[styles.infoText, { color: theme.textSecondary }]}>
                    Enter the 6-digit OTP sent to +91 {mobile}
                  </Text>
                  {devHintOtp && (
                    <TouchableOpacity
                      onPress={() => setOtp(devHintOtp)}
                      style={[styles.devHint, { backgroundColor: isDark ? '#0F172A' : '#DCFCE7' }]}
                    >
                      <Text style={{ color: '#16A34A', fontSize: 12, fontWeight: '700' }}>
                        Dev OTP: {devHintOtp} (Tap to auto-fill)
                      </Text>
                    </TouchableOpacity>
                  )}

                  <View style={[styles.inputWrapper, { backgroundColor: inputBg, borderColor: inputBorder }]}>
                    <ShieldCheck size={16} color="#16A34A" />
                    <TextInput
                      style={[styles.input, { color: theme.textPrimary, letterSpacing: 4, fontWeight: '700' }]}
                      placeholder="6-digit OTP"
                      placeholderTextColor={theme.textMuted}
                      keyboardType="number-pad"
                      maxLength={6}
                      value={otp}
                      onChangeText={(v) => {
                        setOtp(v.replace(/\D/g, ''));
                        setError(null);
                      }}
                    />
                  </View>

                  <TouchableOpacity onPress={handleVerifyOtp} disabled={loading} style={styles.btnWrap}>
                    <LinearGradient colors={['#16A34A', '#1D4ED8']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.btnGrad}>
                      {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.btnText}>Verify OTP</Text>}
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              )}

              {/* Step 3: Create New Password */}
              {step === 'RESET' && (
                <View style={styles.body}>
                  <Text style={[styles.label, { color: theme.textPrimary }]}>New Password / PIN</Text>
                  <View style={[styles.inputWrapper, { backgroundColor: inputBg, borderColor: inputBorder }]}>
                    <Lock size={16} color="#16A34A" />
                    <TextInput
                      style={[styles.input, { color: theme.textPrimary }]}
                      placeholder="Enter new password or PIN"
                      placeholderTextColor={theme.textMuted}
                      secureTextEntry={!showNewPw}
                      value={newPassword}
                      onChangeText={(v) => {
                        setNewPassword(v);
                        setError(null);
                      }}
                    />
                    <TouchableOpacity onPress={() => setShowNewPw((p) => !p)}>
                      {showNewPw ? <EyeOff size={16} color={theme.textMuted} /> : <Eye size={16} color={theme.textMuted} />}
                    </TouchableOpacity>
                  </View>

                  <Text style={[styles.label, { color: theme.textPrimary, marginTop: 10 }]}>Confirm New Password</Text>
                  <View style={[styles.inputWrapper, { backgroundColor: inputBg, borderColor: inputBorder }]}>
                    <Lock size={16} color="#16A34A" />
                    <TextInput
                      style={[styles.input, { color: theme.textPrimary }]}
                      placeholder="Re-enter new password"
                      placeholderTextColor={theme.textMuted}
                      secureTextEntry={!showNewPw}
                      value={confirmPassword}
                      onChangeText={(v) => {
                        setConfirmPassword(v);
                        setError(null);
                      }}
                    />
                  </View>

                  <TouchableOpacity onPress={handleResetPassword} style={[styles.btnWrap, { marginTop: 14 }]}>
                    <LinearGradient colors={['#16A34A', '#1D4ED8']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.btnGrad}>
                      <Text style={styles.btnText}>Update Password</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              )}

              {/* Step 4: Success */}
              {step === 'DONE' && (
                <View style={styles.doneBox}>
                  <CheckCircle2 size={44} color="#16A34A" />
                  <Text style={[styles.doneTitle, { color: theme.textPrimary }]}>Password Updated!</Text>
                  <Text style={[styles.doneSub, { color: theme.textMuted }]}>
                    You can now sign in with your new password for +91 {mobile}.
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      const clean = OtpService.normalizePhoneNumber(mobile);
                      resetModalState();
                      onResetSuccess(clean);
                    }}
                    style={[styles.btnWrap, { width: '100%' }]}
                  >
                    <LinearGradient colors={['#16A34A', '#1D4ED8']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.btnGrad}>
                      <Text style={styles.btnText}>Back to Sign In</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 12,
  },
  errorBox: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
  errorText: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  body: {
    gap: 6,
  },
  label: {
    fontSize: 12.5,
    fontWeight: '700',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 13,
    marginBottom: 6,
  },
  devHint: {
    padding: 8,
    borderRadius: 8,
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.4,
    borderRadius: 11,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  prefix: {
    fontSize: 13,
    fontWeight: '700',
  },
  input: {
    flex: 1,
    fontSize: 14,
    height: '100%',
  },
  btnWrap: {
    borderRadius: 11,
    overflow: 'hidden',
    marginTop: 12,
  },
  btnGrad: {
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  doneBox: {
    alignItems: 'center',
    paddingVertical: 10,
    gap: 10,
  },
  doneTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  doneSub: {
    fontSize: 13,
    textAlign: 'center',
  },
});
