import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Switch,
  Linking,
  TouchableWithoutFeedback,
  useWindowDimensions,
  Animated,
  AccessibilityInfo,
} from 'react-native';
import {
  Globe,
  Moon,
  Sun,
  SlidersHorizontal,
  PhoneCall,
  Info,
  LogOut,
  ChevronRight,
  Layers,
  MapPin,
  Package,
  Zap,
  Phone,
  Sprout,
  Box,
  X,
  Check,
  ShieldCheck,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeContext';
import { ThemeMode } from '../theme/colors';
import { useLanguage } from '../i18n/LanguageContext';
import { UserProfile, LanguageCode } from '../types/user';
import OjasColdStorageIllustration from '../components/auth/OjasColdStorageIllustration';
import LanguageSelectorModal from '../components/LanguageSelectorModal';

interface ProfileScreenProps {
  user: UserProfile;
  onUpdateLanguage: (lang: LanguageCode) => void;
  onToggleTempUnit: () => void;
  onToggleNotifications: () => void;
  isDemoActive: boolean;
  onToggleDemoMode: () => void;
  onLogout: () => void;
}

export default function ProfileScreen({
  user,
  onUpdateLanguage,
  onToggleTempUnit,
  onToggleNotifications,
  isDemoActive,
  onToggleDemoMode,
  onLogout,
}: ProfileScreenProps) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 860;
  const isCompact = width < 520;

  const { theme, themeMode, setThemeMode } = useTheme();
  const { language, t } = useLanguage();
  const isDark = themeMode === 'DARK';

  const [activeModal, setActiveModal] = useState<'LANGUAGE' | 'THEME' | 'UNITS' | 'SUPPORT' | 'ABOUT' | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => setReduceMotion(enabled))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      fadeAnim.setValue(1);
      return;
    }
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 320,
      useNativeDriver: true,
    }).start();
  }, [reduceMotion, fadeAnim]);

  const handleSupportCall = () => {
    Linking.openURL('tel:18001801551').catch(() => {});
  };

  const getInitials = (name: string) => {
    const parts = (name || 'Kisan').trim().split(' ');
    if (parts.length >= 2 && parts[0] && parts[1]) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return (name?.[0] || 'K').toUpperCase();
  };

  const storageSpecs = [
    {
      id: 'storage-id',
      label: t('storageId', 'Storage ID'),
      value: user.coldStorageId,
      icon: <Layers size={18} color="#16A34A" strokeWidth={2.2} />,
      accentColor: '#16A34A',
      cardBg: isDark ? 'rgba(22, 163, 74, 0.12)' : '#F0FDF4',
      iconBg: isDark ? 'rgba(22, 163, 74, 0.2)' : '#DCFCE7',
      borderColor: isDark ? 'rgba(34, 197, 94, 0.25)' : '#DCFCE7',
    },
    {
      id: 'location',
      label: t('farmLocation', 'Chamber Location'),
      value: user.location,
      icon: <MapPin size={18} color="#0284C7" strokeWidth={2.2} />,
      accentColor: '#0284C7',
      cardBg: isDark ? 'rgba(2, 132, 199, 0.12)' : '#EFF6FF',
      iconBg: isDark ? 'rgba(2, 132, 199, 0.2)' : '#E0F2FE',
      borderColor: isDark ? 'rgba(56, 189, 248, 0.25)' : '#DBEAFE',
    },
    {
      id: 'capacity',
      label: t('totalCapacity', 'Total Capacity'),
      value: `${user.totalCapacityKg} kg`,
      icon: <Package size={18} color="#F59E0B" strokeWidth={2.2} />,
      accentColor: '#F59E0B',
      cardBg: isDark ? 'rgba(245, 158, 11, 0.12)' : '#FFF7ED',
      iconBg: isDark ? 'rgba(245, 158, 11, 0.2)' : '#FEF3C7',
      borderColor: isDark ? 'rgba(245, 158, 11, 0.25)' : '#FDE68A',
    },
    {
      id: 'generation',
      label: t('generationLink', 'Generation Link'),
      value: t('vawtLiFePO4', 'VAWT Wind + LiFePO4'),
      icon: <Zap size={18} color="#8B5CF6" strokeWidth={2.2} />,
      accentColor: '#8B5CF6',
      cardBg: isDark ? 'rgba(139, 92, 246, 0.12)' : '#F3E8FF',
      iconBg: isDark ? 'rgba(139, 92, 246, 0.2)' : '#EDE9FE',
      borderColor: isDark ? 'rgba(139, 92, 246, 0.25)' : '#E9D5FF',
    },
  ];

  const settingsRows = [
    {
      id: 'language',
      title: t('languageSelect', 'Language / भाषा'),
      subtitle: 'Choose your preferred language for the app.',
      value: language.toUpperCase(),
      valueColor: '#16A34A',
      valueBg: isDark ? 'rgba(22, 163, 74, 0.16)' : '#DCFCE7',
      icon: <Globe size={18} color="#16A34A" strokeWidth={2.2} />,
      iconBg: isDark ? 'rgba(22, 163, 74, 0.16)' : '#DCFCE7',
      onPress: () => setActiveModal('LANGUAGE'),
    },
    {
      id: 'theme',
      title: t('themeMode', 'Theme Mode'),
      subtitle: 'Switch between Light and Dark mode.',
      value: themeMode,
      valueColor: isDark ? '#38BDF8' : '#0284C7',
      valueBg: isDark ? 'rgba(2, 132, 199, 0.16)' : '#E0F2FE',
      icon: isDark ? (
        <Moon size={18} color="#38BDF8" strokeWidth={2.2} />
      ) : (
        <Sun size={18} color="#0284C7" strokeWidth={2.2} />
      ),
      iconBg: isDark ? 'rgba(2, 132, 199, 0.16)' : '#E0F2FE',
      onPress: () => setActiveModal('THEME'),
    },
    {
      id: 'units',
      title: t('unitsParams', 'Units & Parameters'),
      subtitle: 'Set measurement units (Temperature, Weight, etc.).',
      value: `${user.tempUnit} · ${user.weightUnit}`,
      valueColor: '#8B5CF6',
      valueBg: isDark ? 'rgba(139, 92, 246, 0.16)' : '#F3E8FF',
      icon: <SlidersHorizontal size={18} color="#8B5CF6" strokeWidth={2.2} />,
      iconBg: isDark ? 'rgba(139, 92, 246, 0.16)' : '#F3E8FF',
      onPress: () => setActiveModal('UNITS'),
    },
    {
      id: 'support',
      title: t('supportHelp', 'Kisan Help & Support'),
      subtitle: 'Get help, contact support, or raise a query.',
      value: null,
      valueColor: '#16A34A',
      valueBg: 'transparent',
      icon: <PhoneCall size={18} color="#16A34A" strokeWidth={2.2} />,
      iconBg: isDark ? 'rgba(22, 163, 74, 0.16)' : '#DCFCE7',
      onPress: () => setActiveModal('SUPPORT'),
    },
    {
      id: 'about',
      title: t('aboutApp', 'About App'),
      subtitle: 'App version, features, and system information.',
      value: 'v2.4.1',
      valueColor: '#0284C7',
      valueBg: isDark ? 'rgba(2, 132, 199, 0.16)' : '#E0F2FE',
      icon: <Info size={18} color="#0284C7" strokeWidth={2.2} />,
      iconBg: isDark ? 'rgba(2, 132, 199, 0.16)' : '#E0F2FE',
      onPress: () => setActiveModal('ABOUT'),
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDark ? theme.background : '#F5F8FC' }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* 1. Farmer Profile Hero Banner */}
      <Animated.View style={{ opacity: fadeAnim }}>
        <LinearGradient
          colors={
            isDark
              ? ['#0F172A', '#064E3B', '#065F46']
              : ['#EFF6FF', '#F0FDF4', '#DCFCE7']
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0.6 }}
          style={[
            styles.heroBanner,
            {
              borderColor: isDark ? '#334155' : '#D1FAE5',
              shadowColor: theme.shadowColor,
            },
            isCompact && styles.heroBannerCompact,
          ]}
        >
          {/* Left + Center Farmer Identity */}
          <View style={styles.heroLeftCluster}>
            <View
              style={[
                styles.avatarCircle,
                { borderColor: isDark ? '#4ADE80' : '#FFFFFF' },
              ]}
            >
              <Text style={styles.avatarText}>{getInitials(user.name)}</Text>
            </View>

            <View style={styles.heroInfo}>
              <Text style={[styles.farmerName, { color: theme.textPrimary }]}>
                {user.name}
              </Text>
              <View style={styles.mobileRow}>
                <Phone size={13} color={theme.textSecondary} strokeWidth={2.2} />
                <Text style={[styles.farmerMobile, { color: theme.textSecondary }]}>
                  +91 {user.mobile}
                </Text>
              </View>
              <View
                style={[
                  styles.farmPill,
                  {
                    backgroundColor: isDark ? 'rgba(22, 163, 74, 0.22)' : '#DCFCE7',
                    borderColor: isDark ? 'rgba(74, 222, 128, 0.3)' : '#BBF7D0',
                  },
                ]}
              >
                <Sprout size={14} color="#16A34A" strokeWidth={2.3} />
                <Text
                  style={[
                    styles.farmText,
                    { color: isDark ? '#86EFAC' : '#15803D' },
                  ]}
                  numberOfLines={1}
                >
                  {user.farmName}
                </Text>
              </View>
            </View>
          </View>

          {/* Right Section: Solar Cold Storage Vector Illustration (Desktop / Tablet) */}
          {isDesktop && (
            <View style={styles.heroIllustrationWrap}>
              <OjasColdStorageIllustration compact />
            </View>
          )}
        </LinearGradient>
      </Animated.View>

      {/* 2. Cold Storage Specifications */}
      <View
        style={[
          styles.storageCard,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
            shadowColor: theme.shadowColor,
          },
        ]}
      >
        <View style={styles.sectionHeaderRow}>
          <View
            style={[
              styles.sectionHeaderIcon,
              { backgroundColor: isDark ? 'rgba(22, 163, 74, 0.16)' : '#DCFCE7' },
            ]}
          >
            <Box size={16} color="#16A34A" strokeWidth={2.3} />
          </View>
          <Text style={[styles.cardHeaderTitle, { color: theme.textPrimary }]}>
            {t('storageSpecs', 'Cold Storage Specifications')}
          </Text>
        </View>

        <View style={[styles.specsGrid, !isDesktop && styles.specsGridWrapped]}>
          {storageSpecs.map((spec) => (
            <View
              key={spec.id}
              style={[
                styles.specCard,
                {
                  backgroundColor: spec.cardBg,
                  borderColor: spec.borderColor,
                },
                isDesktop ? styles.specCardDesktop : isCompact ? styles.specCardMobile : styles.specCardTablet,
              ]}
            >
              <View style={[styles.specIconCircle, { backgroundColor: spec.iconBg }]}>
                {spec.icon}
              </View>
              <View style={styles.specTextBlock}>
                <Text style={[styles.specLabel, { color: theme.textMuted }]} numberOfLines={1}>
                  {spec.label}
                </Text>
                <Text
                  style={[
                    styles.specValue,
                    { color: spec.id === 'generation' ? spec.accentColor : theme.textPrimary },
                  ]}
                  numberOfLines={2}
                >
                  {spec.value}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* 3. Settings & Preferences Card */}
      <View
        style={[
          styles.menuCard,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
            shadowColor: theme.shadowColor,
          },
        ]}
      >
        {settingsRows.map((row, idx) => (
          <TouchableOpacity
            key={row.id}
            style={[
              styles.menuItem,
              idx < settingsRows.length - 1 && {
                borderBottomWidth: 1,
                borderBottomColor: theme.borderLight,
              },
            ]}
            onPress={row.onPress}
            activeOpacity={0.72}
            accessibilityRole="button"
            accessibilityLabel={row.title}
          >
            <View style={styles.menuLeft}>
              <View style={[styles.menuIcon, { backgroundColor: row.iconBg }]}>
                {row.icon}
              </View>
              <View style={styles.menuTextBlock}>
                <Text style={[styles.menuLabel, { color: theme.textPrimary }]}>
                  {row.title}
                </Text>
                <Text style={[styles.menuSub, { color: theme.textMuted }]} numberOfLines={1}>
                  {row.subtitle}
                </Text>
              </View>
            </View>

            <View style={styles.menuRight}>
              {row.value && (
                <View style={[styles.valuePill, { backgroundColor: row.valueBg }]}>
                  <Text style={[styles.menuValText, { color: row.valueColor }]}>
                    {row.value}
                  </Text>
                </View>
              )}
              <ChevronRight size={17} color={theme.textMuted} strokeWidth={2.2} />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* 4. Logout Button */}
      <TouchableOpacity
        style={[
          styles.logoutBtn,
          {
            backgroundColor: isDark ? 'rgba(239, 68, 68, 0.14)' : '#FEF2F2',
            borderColor: isDark ? 'rgba(239, 68, 68, 0.35)' : '#FECACA',
          },
        ]}
        onPress={onLogout}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel="Logout from Account"
      >
        <LogOut size={17} color="#DC2626" strokeWidth={2.3} />
        <Text style={styles.logoutText}>
          {t('logoutAccount', 'Logout from Account')}
        </Text>
      </TouchableOpacity>

      {/* 1. Separate Language Selector Modal */}
      <LanguageSelectorModal
        visible={activeModal === 'LANGUAGE'}
        onClose={() => setActiveModal(null)}
      />

      {/* 2. Separate Theme Mode Modal */}
      <Modal
        visible={activeModal === 'THEME'}
        transparent
        animationType="fade"
        onRequestClose={() => setActiveModal(null)}
      >
        <TouchableWithoutFeedback onPress={() => setActiveModal(null)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={[styles.modalCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <View style={styles.modalHeader}>
                  <View style={styles.modalTitleRow}>
                    <View style={[styles.modalIconBox, { backgroundColor: isDark ? 'rgba(2,132,199,0.18)' : '#E0F2FE' }]}>
                      {isDark ? <Moon size={18} color="#38BDF8" /> : <Sun size={18} color="#0284C7" />}
                    </View>
                    <View>
                      <Text style={[styles.modalTitle, { color: theme.textPrimary }]}>{t('themeMode', 'Theme Mode')}</Text>
                      <Text style={[styles.modalSubtitle, { color: theme.textMuted }]}>Choose your visual appearance</Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={() => setActiveModal(null)} style={styles.modalCloseBtn}>
                    <X size={18} color={theme.textMuted} />
                  </TouchableOpacity>
                </View>

                <View style={styles.themeOptionsList}>
                  {([
                    { id: 'LIGHT' as ThemeMode, title: 'Light Mode', desc: 'Crisp bright clarity for outdoor sunlight', color: '#F59E0B' },
                    { id: 'MILD' as ThemeMode, title: 'Mild Comfort', desc: 'Warm soothing tone for extended viewing', color: '#EA580C' },
                    { id: 'DARK' as ThemeMode, title: 'Dark Mode', desc: 'Low-glare dark contrast for night use', color: '#38BDF8' },
                  ]).map((opt) => {
                    const selected = themeMode === opt.id;
                    return (
                      <TouchableOpacity
                        key={opt.id}
                        onPress={() => {
                          setThemeMode(opt.id);
                          setActiveModal(null);
                        }}
                        style={[
                          styles.themeOptionCard,
                          {
                            backgroundColor: selected ? (isDark ? 'rgba(22,163,74,0.16)' : '#F0FDF4') : theme.backgroundSubtle,
                            borderColor: selected ? '#16A34A' : theme.border,
                          },
                        ]}
                      >
                        <View style={styles.themeOptionText}>
                          <Text style={[styles.themeOptionTitle, { color: theme.textPrimary }]}>{opt.title}</Text>
                          <Text style={[styles.themeOptionDesc, { color: theme.textMuted }]}>{opt.desc}</Text>
                        </View>
                        {selected && (
                          <View style={styles.selectedCheck}>
                            <Check size={14} color="#FFFFFF" strokeWidth={3} />
                          </View>
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* 3. Separate Units & Parameters Modal */}
      <Modal
        visible={activeModal === 'UNITS'}
        transparent
        animationType="fade"
        onRequestClose={() => setActiveModal(null)}
      >
        <TouchableWithoutFeedback onPress={() => setActiveModal(null)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={[styles.modalCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <View style={styles.modalHeader}>
                  <View style={styles.modalTitleRow}>
                    <View style={[styles.modalIconBox, { backgroundColor: isDark ? 'rgba(139,92,246,0.18)' : '#F3E8FF' }]}>
                      <SlidersHorizontal size={18} color="#8B5CF6" />
                    </View>
                    <View>
                      <Text style={[styles.modalTitle, { color: theme.textPrimary }]}>{t('unitsParams', 'Units & Parameters')}</Text>
                      <Text style={[styles.modalSubtitle, { color: theme.textMuted }]}>Configure measurement & alert preferences</Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={() => setActiveModal(null)} style={styles.modalCloseBtn}>
                    <X size={18} color={theme.textMuted} />
                  </TouchableOpacity>
                </View>

                <View style={styles.unitsList}>
                  <View style={[styles.unitRow, { borderBottomColor: theme.borderLight }]}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.unitTitle, { color: theme.textPrimary }]}>{t('tempUnit', 'Temperature Unit')}</Text>
                      <Text style={[styles.unitSub, { color: theme.textMuted }]}>Currently displaying {user.tempUnit}</Text>
                    </View>
                    <TouchableOpacity
                      onPress={onToggleTempUnit}
                      style={[styles.unitTogglePill, { backgroundColor: isDark ? 'rgba(22,163,74,0.18)' : '#DCFCE7', borderColor: '#16A34A' }]}
                    >
                      <Text style={[styles.unitToggleLabel, { color: isDark ? '#4ADE80' : '#15803D' }]}>{user.tempUnit}</Text>
                    </TouchableOpacity>
                  </View>

                  <View style={[styles.unitRow, { borderBottomColor: theme.borderLight }]}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.unitTitle, { color: theme.textPrimary }]}>Weight Unit</Text>
                      <Text style={[styles.unitSub, { color: theme.textMuted }]}>Standard chamber capacity unit</Text>
                    </View>
                    <View style={[styles.unitTogglePill, { backgroundColor: theme.backgroundSubtle, borderColor: theme.border }]}>
                      <Text style={[styles.unitToggleLabel, { color: theme.textPrimary }]}>{user.weightUnit}</Text>
                    </View>
                  </View>

                  <View style={[styles.unitRow, { borderBottomColor: theme.borderLight }]}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.unitTitle, { color: theme.textPrimary }]}>{t('pushNotifications', 'Push Alerts')}</Text>
                      <Text style={[styles.unitSub, { color: theme.textMuted }]}>Critical temperature & battery alerts</Text>
                    </View>
                    <Switch
                      value={user.notificationsEnabled}
                      onValueChange={onToggleNotifications}
                      trackColor={{ false: theme.border, true: '#16A34A' }}
                    />
                  </View>

                  <View style={[styles.unitRow, { borderBottomWidth: 0 }]}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.unitTitle, { color: theme.textPrimary }]}>{t('judgeDemoMode', 'Judge Presentation Demo')}</Text>
                      <Text style={[styles.unitSub, { color: theme.textMuted }]}>10-Step automated simulation</Text>
                    </View>
                    <Switch
                      value={isDemoActive}
                      onValueChange={onToggleDemoMode}
                      trackColor={{ false: theme.border, true: '#16A34A' }}
                    />
                  </View>
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* 4. Separate Kisan Help & Support Modal */}
      <Modal
        visible={activeModal === 'SUPPORT'}
        transparent
        animationType="fade"
        onRequestClose={() => setActiveModal(null)}
      >
        <TouchableWithoutFeedback onPress={() => setActiveModal(null)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={[styles.modalCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <View style={styles.modalHeader}>
                  <View style={styles.modalTitleRow}>
                    <View style={[styles.modalIconBox, { backgroundColor: isDark ? 'rgba(22,163,74,0.18)' : '#DCFCE7' }]}>
                      <PhoneCall size={18} color="#16A34A" />
                    </View>
                    <View>
                      <Text style={[styles.modalTitle, { color: theme.textPrimary }]}>{t('supportHelp', 'Kisan Help & Support')}</Text>
                      <Text style={[styles.modalSubtitle, { color: theme.textMuted }]}>24/7 Agricultural Cold-Chain Assistance</Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={() => setActiveModal(null)} style={styles.modalCloseBtn}>
                    <X size={18} color={theme.textMuted} />
                  </TouchableOpacity>
                </View>

                <View style={[styles.supportInfoBox, { backgroundColor: isDark ? '#0F172A' : '#F0FDF4', borderColor: isDark ? '#334155' : '#BBF7D0' }]}>
                  <Text style={[styles.supportLabel, { color: theme.textMuted }]}>Kisan Agro Toll-Free Helpline</Text>
                  <Text style={[styles.supportNumber, { color: '#16A34A' }]}>1800-180-1551</Text>
                  <Text style={[styles.supportSub, { color: theme.textSecondary }]}>
                    Chamber ID: {user.coldStorageId} • Available in English, Hindi & Regional Languages
                  </Text>
                </View>

                <TouchableOpacity onPress={handleSupportCall} style={styles.supportCallBtn}>
                  <PhoneCall size={16} color="#FFFFFF" />
                  <Text style={styles.supportCallBtnText}>Call Kisan Helpline Now</Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* 5. Separate About App Modal */}
      <Modal
        visible={activeModal === 'ABOUT'}
        transparent
        animationType="fade"
        onRequestClose={() => setActiveModal(null)}
      >
        <TouchableWithoutFeedback onPress={() => setActiveModal(null)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={[styles.modalCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <View style={styles.modalHeader}>
                  <View style={styles.modalTitleRow}>
                    <View style={[styles.modalIconBox, { backgroundColor: isDark ? 'rgba(2,132,199,0.18)' : '#E0F2FE' }]}>
                      <Info size={18} color="#0284C7" />
                    </View>
                    <View>
                      <Text style={[styles.modalTitle, { color: theme.textPrimary }]}>{t('aboutAppDialogTitle', 'About OJAS Smart Cold Storage')}</Text>
                      <Text style={[styles.modalSubtitle, { color: theme.textMuted }]}>Version 2.4.1 (Hybrid Off-Grid Edition)</Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={() => setActiveModal(null)} style={styles.modalCloseBtn}>
                    <X size={18} color={theme.textMuted} />
                  </TouchableOpacity>
                </View>

                <View style={[styles.aboutBox, { backgroundColor: theme.backgroundSubtle, borderColor: theme.border }]}>
                  <View style={styles.aboutRow}>
                    <ShieldCheck size={16} color="#16A34A" />
                    <Text style={[styles.aboutText, { color: theme.textPrimary }]}>
                      Solar, Wind & Biomass Hybrid Mini Cold Storage for NER Farmers
                    </Text>
                  </View>
                  <Text style={[styles.aboutDesc, { color: theme.textSecondary }]}>
                    Real-time IoT chamber telemetry, RFID crate tracking, AI freshness diagnostics, and multilingual farmer support.
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => setActiveModal(null)}
                  style={[styles.aboutDoneBtn, { backgroundColor: '#16A34A' }]}
                >
                  <Text style={styles.aboutDoneText}>Done</Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 120,
  },
  heroBanner: {
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: 18,
    paddingHorizontal: 20,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
    overflow: 'hidden',
  },
  heroBannerCompact: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  heroLeftCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
    minWidth: 0,
  },
  avatarCircle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#16A34A',
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  heroInfo: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  farmerName: {
    fontSize: 18.5,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  mobileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  farmerMobile: {
    fontSize: 13,
    fontWeight: '600',
  },
  farmPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    marginTop: 4,
  },
  farmText: {
    fontSize: 12,
    fontWeight: '700',
  },
  heroIllustrationWrap: {
    width: 250,
    flexShrink: 0,
  },
  storageCard: {
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 10,
    elevation: 1,
    marginBottom: 14,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 12,
  },
  sectionHeaderIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeaderTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  specsGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  specsGridWrapped: {
    flexWrap: 'wrap',
  },
  specCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  specCardDesktop: {
    flex: 1,
  },
  specCardTablet: {
    width: '48.8%',
  },
  specCardMobile: {
    width: '100%',
  },
  specIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  specTextBlock: {
    flex: 1,
    minWidth: 0,
  },
  specLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  specValue: {
    fontSize: 14,
    fontWeight: '800',
    marginTop: 1,
  },
  menuCard: {
    borderRadius: 18,
    paddingHorizontal: 16,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 10,
    elevation: 1,
    marginBottom: 14,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    gap: 12,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    minWidth: 0,
  },
  menuIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  menuTextBlock: {
    flex: 1,
    minWidth: 0,
  },
  menuLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  menuSub: {
    fontSize: 11.5,
    marginTop: 1,
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  valuePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  menuValText: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 20,
  },
  logoutText: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '800',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
  },
  modalCard: {
    width: '100%',
    maxWidth: 420,
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    gap: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  modalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  modalIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  modalSubtitle: {
    fontSize: 12,
  },
  modalCloseBtn: {
    padding: 4,
  },
  themeOptionsList: {
    gap: 10,
  },
  themeOptionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 13,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  themeOptionText: {
    flex: 1,
  },
  themeOptionTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  themeOptionDesc: {
    fontSize: 11.5,
    marginTop: 2,
  },
  selectedCheck: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#16A34A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unitsList: {
    gap: 4,
  },
  unitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    gap: 10,
  },
  unitTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  unitSub: {
    fontSize: 11.5,
    marginTop: 1,
  },
  unitTogglePill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 9,
    borderWidth: 1,
  },
  unitToggleLabel: {
    fontSize: 13,
    fontWeight: '800',
  },
  supportInfoBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    alignItems: 'center',
    gap: 4,
  },
  supportLabel: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  supportNumber: {
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  supportSub: {
    fontSize: 11.5,
    textAlign: 'center',
    marginTop: 2,
  },
  supportCallBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#16A34A',
    paddingVertical: 12,
    borderRadius: 12,
  },
  supportCallBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  aboutBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    gap: 8,
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  aboutText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
  },
  aboutDesc: {
    fontSize: 12,
    lineHeight: 18,
  },
  aboutDoneBtn: {
    paddingVertical: 11,
    borderRadius: 11,
    alignItems: 'center',
  },
  aboutDoneText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
