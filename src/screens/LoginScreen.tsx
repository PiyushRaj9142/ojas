import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Easing,
  Modal,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useWindowDimensions,
  AccessibilityInfo,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import {
  Sprout,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  X,
  Leaf,
} from 'lucide-react-native';

import { useTheme } from '../theme/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';
import { UserProfile } from '../types/user';
import {
  findUserByPhone,
  verifyUserCredentials,
  registerNewUser,
  isDemoEnvironment,
} from '../data/mockUsers';
import { OtpService } from '../services/otpService';

import LanguageSelectorModal from '../components/LanguageSelectorModal';
import OjasNavbar from '../components/auth/OjasNavbar';
import OjasBrandingPanel from '../components/auth/OjasBrandingPanel';
import AuthTabs from '../components/auth/AuthTabs';
import FarmerLoginForm from '../components/auth/FarmerLoginForm';
import FarmerRegistrationForm, {
  NER_STATE_DISTRICTS,
  RegistrationPayload,
} from '../components/auth/FarmerRegistrationForm';
import ForgotPasswordModal from '../components/auth/ForgotPasswordModal';

const REMEMBER_ME_KEY = '@ojas_remembered_identifier_v1';

interface LoginScreenProps {
  onLoginSuccess: (user: UserProfile) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 960;
  const isTablet = width >= 640 && width < 960;

  const { theme, themeMode } = useTheme();
  const { language, t } = useLanguage();
  const isDark = themeMode === 'DARK';

  // UI & Modal State
  const [authMode, setAuthMode] = useState<'LOGIN' | 'SIGNUP'>('LOGIN');
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Login State
  const [loginIdentifier, setLoginIdentifier] = useState(
    isDemoEnvironment() ? '9876543210' : ''
  );
  const [loginPassword, setLoginPassword] = useState(
    isDemoEnvironment() ? '1234' : ''
  );
  const [rememberMe, setRememberMe] = useState(true);

  // Signup State
  const [regForm, setRegForm] = useState<RegistrationPayload>({
    fullName: '',
    mobile: '',
    email: '',
    state: 'Assam',
    district: NER_STATE_DISTRICTS.Assam[0],
    village: '',
    storageId: `SC-${Math.floor(100 + Math.random() * 900)}`,
    password: '',
    confirmPassword: '',
  });

  // OTP Verification State (for Sign Up)
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [expectedOtp, setExpectedOtp] = useState('');
  const [otpToken, setOtpToken] = useState<string | null>(null);
  const [otpStatusMessage, setOtpStatusMessage] = useState<string | null>(null);
  const [pendingRegData, setPendingRegData] = useState<RegistrationPayload | null>(null);

  // Accessibility & Animations
  const [reduceMotion, setReduceMotion] = useState(false);
  const entranceAnim = useRef(new Animated.Value(0)).current;
  const formFadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => setReduceMotion(enabled))
      .catch(() => {});

    // Load remembered identifier if saved
    AsyncStorage.getItem(REMEMBER_ME_KEY)
      .then((savedId) => {
        if (savedId) {
          setLoginIdentifier(savedId);
          setRememberMe(true);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      entranceAnim.setValue(1);
      return;
    }
    Animated.timing(entranceAnim, {
      toValue: 1,
      duration: 420,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [reduceMotion, entranceAnim]);

  const handleSwitchTab = (mode: 'LOGIN' | 'SIGNUP') => {
    if (mode === authMode) return;
    setErrorMessage(null);
    setSuccessMessage(null);

    if (reduceMotion) {
      setAuthMode(mode);
      if (mode === 'SIGNUP') {
        setRegForm((prev) => ({
          ...prev,
          storageId: `SC-${Math.floor(100 + Math.random() * 900)}`,
        }));
      }
      return;
    }

    Animated.timing(formFadeAnim, {
      toValue: 0,
      duration: 110,
      useNativeDriver: true,
    }).start(() => {
      setAuthMode(mode);
      if (mode === 'SIGNUP') {
        setRegForm((prev) => ({
          ...prev,
          storageId: `SC-${Math.floor(100 + Math.random() * 900)}`,
        }));
      }
      Animated.timing(formFadeAnim, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }).start();
    });
  };

  const handleLoginSubmit = () => {
    const trimmedId = loginIdentifier.trim();
    if (!trimmedId) {
      setErrorMessage('Please enter your Mobile Number or Storage ID.');
      return;
    }

    const digits = trimmedId.replace(/\D/g, '');
    const isStorageIdFormat = /^SC-\d{3,}$/i.test(trimmedId) || /^usr-\d+$/i.test(trimmedId);
    const isMobileFormat = digits.length === 10 && /^[6-9]\d{9}$/.test(digits);

    if (!isStorageIdFormat && !isMobileFormat) {
      setErrorMessage('Enter a valid 10-digit Indian mobile number or Storage ID (e.g. SC-001).');
      return;
    }

    if (!loginPassword || loginPassword.trim().length < 4) {
      setErrorMessage('Please enter your Password or 4-digit PIN.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    setTimeout(() => {
      setLoading(false);
      const authenticatedUser = verifyUserCredentials(trimmedId, loginPassword);
      if (!authenticatedUser) {
        setErrorMessage(
          'Invalid Mobile Number / Storage ID or Password. Please check your credentials or Sign Up.'
        );
        return;
      }

      if (rememberMe) {
        AsyncStorage.setItem(REMEMBER_ME_KEY, trimmedId).catch(() => {});
      } else {
        AsyncStorage.removeItem(REMEMBER_ME_KEY).catch(() => {});
      }

      onLoginSuccess({
        ...authenticatedUser,
        language,
        themeMode,
        darkMode: isDark,
        isLoggedIn: true,
      });
    }, 350);
  };

  const handleRegChange = (field: keyof RegistrationPayload, val: string) => {
    setErrorMessage(null);
    setRegForm((prev) => ({ ...prev, [field]: val }));
  };

  const handleSignupSubmit = async () => {
    const cleanMobile = OtpService.normalizePhoneNumber(regForm.mobile);
    if (!regForm.fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!OtpService.isValidPhone(cleanMobile)) {
      setErrorMessage('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (regForm.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regForm.email.trim())) {
      setErrorMessage('Please enter a valid email address or leave it blank.');
      return;
    }
    if (!regForm.state || !regForm.district) {
      setErrorMessage('Please select your State and District.');
      return;
    }
    if (!regForm.village.trim()) {
      setErrorMessage('Please enter your Village or Farm location.');
      return;
    }
    if (regForm.password.length < 4) {
      setErrorMessage('Password / PIN must be at least 4 characters.');
      return;
    }
    if (regForm.password !== regForm.confirmPassword) {
      setErrorMessage('Passwords do not match. Please confirm your password.');
      return;
    }

    // Prevent duplicate farmer accounts
    if (findUserByPhone(cleanMobile)) {
      setErrorMessage('An account with this mobile number already exists. Please Sign In.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber: cleanMobile, purpose: 'SIGNUP' }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await response.json();
        setLoading(false);

        if (!response.ok || !data.success) {
          setErrorMessage(data.error || 'Unable to send OTP to this mobile number. Please check SMS settings.');
          return;
        }

        setOtpToken(data.otpToken || null);
        setExpectedOtp(data.devOtp || '');
        setOtpStatusMessage(data.message || null);
        setOtpCode('');
        setPendingRegData({ ...regForm, mobile: cleanMobile });
        setShowOtpModal(true);
        return;
      }

      throw new Error('OTP API unavailable');
    } catch {
      setLoading(false);
      if (isDemoEnvironment()) {
        const generatedOtp = String(Math.floor(100000 + Math.random() * 900000));
        setOtpToken(null);
        setExpectedOtp(generatedOtp);
        setOtpStatusMessage(null);
        setOtpCode('');
        setPendingRegData({ ...regForm, mobile: cleanMobile });
        setShowOtpModal(true);
      } else {
        setErrorMessage('Unable to connect to OTP service. Please check your internet connection and try again.');
      }
    }
  };

  const handleVerifySignupOtp = async () => {
    if (!pendingRegData) return;
    if (otpCode.trim().length < 6) {
      setErrorMessage('Please enter the 6-digit OTP sent to your mobile number.');
      return;
    }

    if (otpToken) {
      setLoading(true);
      setErrorMessage(null);
      try {
        const res = await fetch('/api/verify-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            phoneNumber: pendingRegData.mobile,
            otp: otpCode.trim(),
            otpToken,
          }),
        });
        const data = await res.json();
        setLoading(false);

        if (!res.ok || !data.success) {
          setErrorMessage(data.error || 'Invalid OTP code. Please try again.');
          return;
        }
      } catch {
        setLoading(false);
        setErrorMessage('Unable to verify OTP right now. Please try again.');
        return;
      }
    } else if (otpCode.trim() !== expectedOtp) {
      setErrorMessage('Invalid OTP code. Please check the verification code.');
      return;
    }

    const newUser = registerNewUser({
      name: pendingRegData.fullName.trim(),
      mobile: pendingRegData.mobile,
      email: pendingRegData.email.trim() || undefined,
      state: pendingRegData.state,
      district: pendingRegData.district,
      village: pendingRegData.village.trim(),
      location: `${pendingRegData.village.trim()}, ${pendingRegData.district}, ${pendingRegData.state}`,
      coldStorageId: pendingRegData.storageId.trim() || undefined,
      password: pendingRegData.password,
      language,
    });

    setShowOtpModal(false);
    setPendingRegData(null);
    setOtpToken(null);
    setSuccessMessage(`Registration successful! Chamber ${newUser.coldStorageId} activated.`);

    onLoginSuccess({
      ...newUser,
      themeMode,
      darkMode: isDark,
      isLoggedIn: true,
    });
  };

  const handleSelectDemoUser = (user: UserProfile) => {
    if (!isDemoEnvironment()) return;
    setLoginIdentifier(user.coldStorageId);
    setLoginPassword('1234');
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  const cardWidth = isDesktop
    ? Math.min(width - 48, 1080)
    : isTablet
    ? Math.min(width - 32, 680)
    : Math.min(width - 24, 460);

  return (
    <View style={[styles.root, { backgroundColor: isDark ? '#020617' : '#F4F9FC' }]}>
      {/* Scenic NER Landscape Gradient Backdrop */}
      <LinearGradient
        colors={
          isDark
            ? ['#020617', '#0F172A', '#064E3B']
            : ['#E0F2FE', '#F4F9FC', '#DCFCE7']
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Subtle Scenic Hills at Bottom (Desktop & Tablet) */}
      {!isDark && (
        <View style={styles.backdropHills} pointerEvents="none">
          <Svg viewBox="0 0 1440 220" width="100%" height="100%" preserveAspectRatio="none">
            <Path
              d="M0,160 Q320,60 720,130 T1440,90 L1440,220 L0,220 Z"
              fill="#BBF7D0"
              opacity="0.45"
            />
            <Path
              d="M0,190 Q420,115 880,170 T1440,145 L1440,220 L0,220 Z"
              fill="#86EFAC"
              opacity="0.35"
            />
          </Svg>
        </View>
      )}

      {/* Top Navigation Bar */}
      <OjasNavbar onOpenLanguageModal={() => setIsLangModalOpen(true)} />

      {/* Main Centered Split-Screen Container */}
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          isDesktop && styles.scrollContentDesktop,
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View
          style={[
            styles.cardContainer,
            {
              width: cardWidth,
              backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
              borderColor: isDark ? '#334155' : 'rgba(226, 232, 240, 0.95)',
              flexDirection: isDesktop ? 'row' : 'column',
              opacity: entranceAnim,
              transform: [
                {
                  translateY: entranceAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [16, 0],
                  }),
                },
              ],
            },
          ]}
        >
          {/* LEFT SECTION: OJAS Branding & Visual Experience (~48%) */}
          <OjasBrandingPanel isDesktop={isDesktop} isTablet={isTablet} />

          {/* RIGHT SECTION: Farmer Authentication (~52%) */}
          <View
            style={[
              styles.rightPanel,
              isDesktop ? styles.rightPanelDesktop : styles.rightPanelMobile,
              { backgroundColor: isDark ? '#1E293B' : '#FFFFFF' },
            ]}
          >
            {/* Subtle Decorative Leaf Accent */}
            <View style={styles.leafAccent} pointerEvents="none">
              <Leaf size={36} color={isDark ? 'rgba(74, 222, 128, 0.14)' : 'rgba(132, 204, 22, 0.25)'} />
            </View>

            {/* Welcome Header */}
            <Text style={[styles.welcomeText, { color: theme.textPrimary }]}>
              {t('welcomeToOjas' as any, 'Welcome to OJAS')}
            </Text>

            <View style={styles.headingRow}>
              <View style={[styles.headingBadge, { backgroundColor: isDark ? '#064E3B' : '#DCFCE7' }]}>
                <Sprout size={18} color="#16A34A" strokeWidth={2.4} />
              </View>
              <Text style={[styles.mainHeading, { color: theme.textPrimary }]}>
                {authMode === 'LOGIN'
                  ? t('loginTitle' as any, 'Farmer Login')
                  : t('signupTitle' as any, 'Register New Chamber')}
              </Text>
            </View>

            <Text style={[styles.subDescription, { color: theme.textMuted }]}>
              {authMode === 'LOGIN'
                ? t(
                    'loginSubtitle' as any,
                    'Enter your Mobile Number or Storage ID to access your cold storage dashboard.'
                  )
                : t(
                    'signupSubtitle' as any,
                    'Register your farm & get an auto-generated Solar Chamber ID'
                  )}
            </Text>

            {/* Sign In / Sign Up Tabs */}
            <AuthTabs activeTab={authMode} onSelectTab={handleSwitchTab} />

            {/* Error or Success Banner */}
            {errorMessage && (
              <View
                style={[
                  styles.alertBanner,
                  {
                    backgroundColor: isDark ? 'rgba(239, 68, 68, 0.14)' : '#FEF2F2',
                    borderColor: isDark ? '#EF4444' : '#FECACA',
                  },
                ]}
                accessibilityLiveRegion="polite"
              >
                <AlertCircle size={16} color="#EF4444" />
                <Text style={[styles.alertText, { color: isDark ? '#FCA5A5' : '#B91C1C' }]}>
                  {errorMessage}
                </Text>
              </View>
            )}

            {successMessage && (
              <View
                style={[
                  styles.alertBanner,
                  {
                    backgroundColor: isDark ? 'rgba(22, 163, 74, 0.14)' : '#DCFCE7',
                    borderColor: '#16A34A',
                  },
                ]}
                accessibilityLiveRegion="polite"
              >
                <CheckCircle2 size={16} color="#16A34A" />
                <Text style={[styles.alertText, { color: isDark ? '#86EFAC' : '#166534' }]}>
                  {successMessage}
                </Text>
              </View>
            )}

            {/* Dynamic Form Content */}
            <Animated.View style={{ opacity: formFadeAnim }}>
              {authMode === 'LOGIN' ? (
                <FarmerLoginForm
                  identifier={loginIdentifier}
                  password={loginPassword}
                  rememberMe={rememberMe}
                  loading={loading}
                  onChangeIdentifier={(v) => {
                    setLoginIdentifier(v);
                    setErrorMessage(null);
                  }}
                  onChangePassword={(v) => {
                    setLoginPassword(v);
                    setErrorMessage(null);
                  }}
                  onToggleRememberMe={() => setRememberMe((prev) => !prev)}
                  onPressForgotPassword={() => setIsForgotModalOpen(true)}
                  onSubmit={handleLoginSubmit}
                  onSelectDemoUser={handleSelectDemoUser}
                />
              ) : (
                <FarmerRegistrationForm
                  values={regForm}
                  loading={loading}
                  onChange={handleRegChange}
                  onSubmit={handleSignupSubmit}
                />
              )}
            </Animated.View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Language Selector Modal (English, Hindi, Assamese & more) */}
      <LanguageSelectorModal
        visible={isLangModalOpen}
        onClose={() => setIsLangModalOpen(false)}
      />

      {/* Forgot Password Flow Modal */}
      <ForgotPasswordModal
        visible={isForgotModalOpen}
        onClose={() => setIsForgotModalOpen(false)}
        onResetSuccess={(resetMobile) => {
          setIsForgotModalOpen(false);
          setAuthMode('LOGIN');
          setLoginIdentifier(resetMobile);
          setLoginPassword('');
          setSuccessMessage('Password updated successfully. Please sign in with your new password.');
        }}
      />

      {/* Registration OTP Verification Modal */}
      <Modal
        visible={showOtpModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowOtpModal(false)}
      >
        <TouchableWithoutFeedback onPress={() => setShowOtpModal(false)}>
          <View style={styles.otpOverlay}>
            <TouchableWithoutFeedback>
              <View
                style={[
                  styles.otpCard,
                  {
                    backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                    borderColor: isDark ? '#334155' : '#E2E8F0',
                  },
                ]}
              >
                <View style={styles.otpHeader}>
                  <View style={styles.otpTitleRow}>
                    <ShieldCheck size={20} color="#16A34A" />
                    <Text style={[styles.otpTitle, { color: theme.textPrimary }]}>
                      Verify Farmer Mobile
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => setShowOtpModal(false)}>
                    <X size={18} color={theme.textMuted} />
                  </TouchableOpacity>
                </View>

                <Text style={[styles.otpDesc, { color: theme.textSecondary }]}>
                  {otpStatusMessage ||
                    `${t('otpSentToPhone' as any, 'Verification OTP & Storage ID sent to')} +91 ${pendingRegData?.mobile}`}
                </Text>

                {expectedOtp ? (
                  <TouchableOpacity
                    onPress={() => setOtpCode(expectedOtp)}
                    style={[
                      styles.devOtpHint,
                      { backgroundColor: isDark ? '#0F172A' : '#DCFCE7' },
                    ]}
                  >
                    <Text style={{ color: '#16A34A', fontSize: 12.5, fontWeight: '700' }}>
                      Dev Verification OTP: {expectedOtp} (Tap to fill)
                    </Text>
                  </TouchableOpacity>
                ) : null}

                <TextInput
                  style={[
                    styles.otpInput,
                    {
                      backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
                      borderColor: isDark ? '#334155' : '#CBD5E1',
                      color: theme.textPrimary,
                    },
                  ]}
                  placeholder="Enter 6-digit OTP"
                  placeholderTextColor={theme.textMuted}
                  keyboardType="number-pad"
                  maxLength={6}
                  value={otpCode}
                  onChangeText={(v) => {
                    setOtpCode(v.replace(/\D/g, ''));
                    setErrorMessage(null);
                  }}
                />

                <TouchableOpacity onPress={handleVerifySignupOtp} style={styles.otpBtnWrap}>
                  <LinearGradient
                    colors={['#16A34A', '#1D4ED8']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.otpBtnGrad}
                  >
                    <Text style={styles.otpBtnText}>Verify & Activate Chamber</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    width: '100%',
    minHeight: Platform.OS === 'web' ? ('100vh' as any) : undefined,
  },
  backdropHills: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 190,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 12,
  },
  scrollContentDesktop: {
    paddingVertical: 22,
    paddingHorizontal: 24,
  },
  cardContainer: {
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 8,
  },
  rightPanel: {
    position: 'relative',
    justifyContent: 'center',
  },
  rightPanelDesktop: {
    width: '52%',
    paddingVertical: 26,
    paddingHorizontal: 32,
  },
  rightPanelMobile: {
    width: '100%',
    paddingVertical: 22,
    paddingHorizontal: 18,
  },
  leafAccent: {
    position: 'absolute',
    top: 16,
    right: 20,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
    marginBottom: 6,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  headingBadge: {
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainHeading: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  subDescription: {
    fontSize: 12.5,
    lineHeight: 18,
    marginBottom: 16,
  },
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginBottom: 12,
  },
  alertText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '600',
  },
  otpOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
  },
  otpCard: {
    width: '100%',
    maxWidth: 390,
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    gap: 12,
  },
  otpHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  otpTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  otpTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  otpDesc: {
    fontSize: 13,
    lineHeight: 19,
  },
  devOtpHint: {
    padding: 9,
    borderRadius: 9,
    alignItems: 'center',
  },
  otpInput: {
    borderWidth: 1.5,
    borderRadius: 11,
    height: 46,
    paddingHorizontal: 14,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 5,
    textAlign: 'center',
  },
  otpBtnWrap: {
    borderRadius: 11,
    overflow: 'hidden',
  },
  otpBtnGrad: {
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBtnText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '800',
  },
});
