import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Modal,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  User,
  Phone,
  Mail,
  MapPin,
  Lock,
  Eye,
  EyeOff,
  ChevronDown,
  QrCode,
  Check,
  X,
  ArrowRight,
} from 'lucide-react-native';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';

export const NER_STATE_DISTRICTS: Record<string, string[]> = {
  Assam: ['Kamrup Metropolitan', 'Jorhat', 'Dibrugarh', 'Nagaon', 'Sonitpur', 'Cachar', 'Tinsukia', 'Barpeta'],
  Meghalaya: ['East Khasi Hills', 'West Garo Hills', 'Ri Bhoi', 'Jaintia Hills'],
  'Arunachal Pradesh': ['Papum Pare', 'Tawang', 'West Kameng', 'Lower Subansiri', 'Lohit'],
  Manipur: ['Imphal West', 'Imphal East', 'Thoubal', 'Bishnupur', 'Churachandpur'],
  Mizoram: ['Aizawl', 'Lunglei', 'Champhai', 'Kolasib'],
  Nagaland: ['Kohima', 'Dimapur', 'Mokokchung', 'Wokha'],
  Tripura: ['West Tripura', 'Gomati', 'North Tripura', 'Dhalai'],
  Sikkim: ['Gangtok', 'Namchi', 'Gyalshing', 'Mangan'],
  Maharashtra: ['Nashik', 'Pune', 'Nagpur', 'Baramati'],
};

export interface RegistrationPayload {
  fullName: string;
  mobile: string;
  email: string;
  state: string;
  district: string;
  village: string;
  storageId: string;
  password: string;
  confirmPassword: string;
}

interface FarmerRegistrationFormProps {
  values: RegistrationPayload;
  loading: boolean;
  onChange: (field: keyof RegistrationPayload, val: string) => void;
  onSubmit: () => void;
}

function getPasswordStrength(pw: string): { label: string; color: string; pct: number } {
  if (!pw) return { label: '', color: '#94A3B8', pct: 0 };
  let score = 0;
  if (pw.length >= 4) score += 1;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score += 1;

  if (score <= 1) return { label: 'Weak', color: '#EF4444', pct: 25 };
  if (score === 2) return { label: 'Fair', color: '#F59E0B', pct: 50 };
  if (score === 3) return { label: 'Good', color: '#38BDF8', pct: 75 };
  return { label: 'Strong', color: '#16A34A', pct: 100 };
}

export default function FarmerRegistrationForm({
  values,
  loading,
  onChange,
  onSubmit,
}: FarmerRegistrationFormProps) {
  const { theme, themeMode } = useTheme();
  const { t } = useLanguage();
  const isDark = themeMode === 'DARK';

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pickerModal, setPickerModal] = useState<'STATE' | 'DISTRICT' | null>(null);

  const states = Object.keys(NER_STATE_DISTRICTS);
  const districts = NER_STATE_DISTRICTS[values.state] || NER_STATE_DISTRICTS.Assam;
  const strength = getPasswordStrength(values.password);
  const passwordsMatch =
    values.confirmPassword.length > 0 && values.password === values.confirmPassword;

  const inputBg = isDark ? '#0F172A' : '#FFFFFF';
  const inputBorder = isDark ? '#334155' : '#CBD5E1';

  return (
    <View style={styles.container}>
      {/* 1. Farmer Full Name */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: theme.textPrimary }]}>
          {t('farmerFullName' as any, 'Farmer Full Name')} <Text style={styles.req}>*</Text>
        </Text>
        <View style={[styles.inputWrapper, { backgroundColor: inputBg, borderColor: inputBorder }]}>
          <User size={16} color="#16A34A" strokeWidth={2.2} />
          <TextInput
            style={[styles.input, { color: theme.textPrimary }]}
            placeholder={t('farmerNamePlaceholder' as any, 'e.g. Ramesh Das')}
            placeholderTextColor={theme.textMuted}
            value={values.fullName}
            onChangeText={(v) => onChange('fullName', v)}
            editable={!loading}
            accessibilityLabel="Farmer Full Name"
          />
        </View>
      </View>

      {/* 2. Mobile Number & 3. Email Address */}
      <View style={styles.twoColRow}>
        <View style={[styles.fieldGroup, styles.halfCol]}>
          <Text style={[styles.label, { color: theme.textPrimary }]}>
            Mobile Number <Text style={styles.req}>*</Text>
          </Text>
          <View style={[styles.inputWrapper, { backgroundColor: inputBg, borderColor: inputBorder }]}>
            <Phone size={15} color="#16A34A" strokeWidth={2.2} />
            <Text style={[styles.prefix, { color: theme.textMuted }]}>+91</Text>
            <TextInput
              style={[styles.input, { color: theme.textPrimary }]}
              placeholder="10-digit mobile"
              placeholderTextColor={theme.textMuted}
              keyboardType="phone-pad"
              maxLength={10}
              value={values.mobile}
              onChangeText={(v) => onChange('mobile', v.replace(/\D/g, ''))}
              editable={!loading}
              accessibilityLabel="Mobile Number"
            />
          </View>
        </View>

        <View style={[styles.fieldGroup, styles.halfCol]}>
          <Text style={[styles.label, { color: theme.textPrimary }]}>Email (Optional)</Text>
          <View style={[styles.inputWrapper, { backgroundColor: inputBg, borderColor: inputBorder }]}>
            <Mail size={15} color="#38BDF8" strokeWidth={2.2} />
            <TextInput
              style={[styles.input, { color: theme.textPrimary }]}
              placeholder="farmer@example.com"
              placeholderTextColor={theme.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              value={values.email}
              onChangeText={(v) => onChange('email', v)}
              editable={!loading}
              accessibilityLabel="Email Address"
            />
          </View>
        </View>
      </View>

      {/* 4. State & 5. District Dropdowns */}
      <View style={styles.twoColRow}>
        <View style={[styles.fieldGroup, styles.halfCol]}>
          <Text style={[styles.label, { color: theme.textPrimary }]}>
            State <Text style={styles.req}>*</Text>
          </Text>
          <TouchableOpacity
            onPress={() => setPickerModal('STATE')}
            activeOpacity={0.8}
            style={[styles.inputWrapper, { backgroundColor: inputBg, borderColor: inputBorder }]}
            accessibilityRole="button"
            accessibilityLabel="Select State"
          >
            <Text style={[styles.selectText, { color: theme.textPrimary }]} numberOfLines={1}>
              {values.state || 'Select State'}
            </Text>
            <ChevronDown size={15} color={theme.textMuted} />
          </TouchableOpacity>
        </View>

        <View style={[styles.fieldGroup, styles.halfCol]}>
          <Text style={[styles.label, { color: theme.textPrimary }]}>
            District <Text style={styles.req}>*</Text>
          </Text>
          <TouchableOpacity
            onPress={() => setPickerModal('DISTRICT')}
            activeOpacity={0.8}
            style={[styles.inputWrapper, { backgroundColor: inputBg, borderColor: inputBorder }]}
            accessibilityRole="button"
            accessibilityLabel="Select District"
          >
            <Text style={[styles.selectText, { color: theme.textPrimary }]} numberOfLines={1}>
              {values.district || 'Select District'}
            </Text>
            <ChevronDown size={15} color={theme.textMuted} />
          </TouchableOpacity>
        </View>
      </View>

      {/* 6. Village & 7. Storage ID */}
      <View style={styles.twoColRow}>
        <View style={[styles.fieldGroup, styles.halfCol]}>
          <Text style={[styles.label, { color: theme.textPrimary }]}>
            Village <Text style={styles.req}>*</Text>
          </Text>
          <View style={[styles.inputWrapper, { backgroundColor: inputBg, borderColor: inputBorder }]}>
            <MapPin size={15} color="#16A34A" strokeWidth={2.2} />
            <TextInput
              style={[styles.input, { color: theme.textPrimary }]}
              placeholder="Village / Block"
              placeholderTextColor={theme.textMuted}
              value={values.village}
              onChangeText={(v) => onChange('village', v)}
              editable={!loading}
              accessibilityLabel="Village"
            />
          </View>
        </View>

        <View style={[styles.fieldGroup, styles.halfCol]}>
          <Text style={[styles.label, { color: theme.textPrimary }]}>Storage ID</Text>
          <View
            style={[
              styles.inputWrapper,
              {
                backgroundColor: isDark ? 'rgba(22, 163, 74, 0.14)' : '#DCFCE7',
                borderColor: '#16A34A',
              },
            ]}
          >
            <QrCode size={15} color="#16A34A" strokeWidth={2.2} />
            <TextInput
              style={[styles.input, { color: isDark ? '#4ADE80' : '#064E3B', fontWeight: '700' }]}
              value={values.storageId}
              onChangeText={(v) => onChange('storageId', v.toUpperCase())}
              autoCapitalize="characters"
              editable={!loading}
              accessibilityLabel="Storage ID"
            />
          </View>
        </View>
      </View>

      {/* 8. Password & 9. Confirm Password */}
      <View style={styles.twoColRow}>
        <View style={[styles.fieldGroup, styles.halfCol]}>
          <Text style={[styles.label, { color: theme.textPrimary }]}>
            Password / PIN <Text style={styles.req}>*</Text>
          </Text>
          <View style={[styles.inputWrapper, { backgroundColor: inputBg, borderColor: inputBorder }]}>
            <Lock size={15} color="#16A34A" strokeWidth={2.2} />
            <TextInput
              style={[styles.input, { color: theme.textPrimary }]}
              placeholder="Min 4 chars"
              placeholderTextColor={theme.textMuted}
              value={values.password}
              onChangeText={(v) => onChange('password', v)}
              secureTextEntry={!showPassword}
              editable={!loading}
              accessibilityLabel="Password"
            />
            <TouchableOpacity onPress={() => setShowPassword((p) => !p)}>
              {showPassword ? (
                <EyeOff size={15} color={theme.textMuted} />
              ) : (
                <Eye size={15} color={theme.textMuted} />
              )}
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.fieldGroup, styles.halfCol]}>
          <Text style={[styles.label, { color: theme.textPrimary }]}>
            Confirm Password <Text style={styles.req}>*</Text>
          </Text>
          <View
            style={[
              styles.inputWrapper,
              {
                backgroundColor: inputBg,
                borderColor:
                  values.confirmPassword.length > 0
                    ? passwordsMatch
                      ? '#16A34A'
                      : '#EF4444'
                    : inputBorder,
              },
            ]}
          >
            <Lock size={15} color={passwordsMatch ? '#16A34A' : theme.textMuted} strokeWidth={2.2} />
            <TextInput
              style={[styles.input, { color: theme.textPrimary }]}
              placeholder="Re-enter password"
              placeholderTextColor={theme.textMuted}
              value={values.confirmPassword}
              onChangeText={(v) => onChange('confirmPassword', v)}
              secureTextEntry={!showConfirm}
              editable={!loading}
              accessibilityLabel="Confirm Password"
            />
            <TouchableOpacity onPress={() => setShowConfirm((p) => !p)}>
              {showConfirm ? (
                <EyeOff size={15} color={theme.textMuted} />
              ) : (
                <Eye size={15} color={theme.textMuted} />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Password Strength Meter */}
      {values.password.length > 0 && (
        <View style={styles.strengthRow}>
          <View style={[styles.strengthTrack, { backgroundColor: isDark ? '#1E293B' : '#E2E8F0' }]}>
            <View
              style={[
                styles.strengthFill,
                { width: `${strength.pct}%` as any, backgroundColor: strength.color },
              ]}
            />
          </View>
          <Text style={[styles.strengthLabel, { color: strength.color }]}>
            {strength.label}
          </Text>
        </View>
      )}

      {/* Submit Button */}
      <TouchableOpacity
        onPress={onSubmit}
        disabled={loading}
        activeOpacity={0.88}
        accessibilityRole="button"
        accessibilityLabel="Register Farmer Account"
        style={[styles.submitWrapper, loading && { opacity: 0.72 }]}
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
                {t('signUpBtn' as any, 'Register & Verify Chamber').replace('🚀', '').trim()}
              </Text>
              <ArrowRight size={17} color="#FFFFFF" strokeWidth={2.5} />
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>

      {/* State / District Selection Modal */}
      <Modal
        visible={pickerModal !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setPickerModal(null)}
      >
        <TouchableWithoutFeedback onPress={() => setPickerModal(null)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View
                style={[
                  styles.modalCard,
                  {
                    backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                    borderColor: isDark ? '#334155' : '#E2E8F0',
                  },
                ]}
              >
                <View style={styles.modalHeader}>
                  <Text style={[styles.modalTitle, { color: theme.textPrimary }]}>
                    {pickerModal === 'STATE' ? 'Select State (NER / Region)' : `Select District (${values.state})`}
                  </Text>
                  <TouchableOpacity onPress={() => setPickerModal(null)}>
                    <X size={18} color={theme.textMuted} />
                  </TouchableOpacity>
                </View>

                <ScrollView style={styles.modalList} showsVerticalScrollIndicator={false}>
                  {(pickerModal === 'STATE' ? states : districts).map((item) => {
                    const isSelected =
                      pickerModal === 'STATE' ? values.state === item : values.district === item;
                    return (
                      <TouchableOpacity
                        key={item}
                        onPress={() => {
                          if (pickerModal === 'STATE') {
                            onChange('state', item);
                            const nextDistricts = NER_STATE_DISTRICTS[item] || [];
                            onChange('district', nextDistricts[0] || '');
                          } else {
                            onChange('district', item);
                          }
                          setPickerModal(null);
                        }}
                        style={[
                          styles.modalOption,
                          {
                            backgroundColor: isSelected
                              ? isDark
                                ? 'rgba(22, 163, 74, 0.2)'
                                : '#DCFCE7'
                              : 'transparent',
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.modalOptionText,
                            { color: isSelected ? '#16A34A' : theme.textPrimary },
                          ]}
                        >
                          {item}
                        </Text>
                        {isSelected && <Check size={16} color="#16A34A" strokeWidth={2.5} />}
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  fieldGroup: {
    marginBottom: 10,
  },
  twoColRow: {
    flexDirection: 'row',
    gap: 10,
  },
  halfCol: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 5,
  },
  req: {
    color: '#EF4444',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.4,
    borderRadius: 11,
    paddingHorizontal: 11,
    height: 42,
    gap: 7,
  },
  prefix: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  input: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '500',
    height: '100%',
    minWidth: 0,
  },
  selectText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
  },
  strengthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  strengthTrack: {
    flex: 1,
    height: 5,
    borderRadius: 999,
    overflow: 'hidden',
  },
  strengthFill: {
    height: '100%',
    borderRadius: 999,
  },
  strengthLabel: {
    fontSize: 11,
    fontWeight: '700',
    minWidth: 44,
    textAlign: 'right',
  },
  submitWrapper: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 4,
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },
  submitGradient: {
    height: 46,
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
    fontSize: 14.5,
    fontWeight: '800',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 380,
    maxHeight: 420,
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  modalList: {
    maxHeight: 320,
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 4,
  },
  modalOptionText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
