import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { Sun, Moon, Globe, ChevronDown } from 'lucide-react-native';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { INDIAN_LANGUAGES } from '../../i18n/translations';

interface OjasNavbarProps {
  onOpenLanguageModal: () => void;
}

export default function OjasNavbar({ onOpenLanguageModal }: OjasNavbarProps) {
  const { width } = useWindowDimensions();
  const isCompact = width < 640;
  const { theme, themeMode, setThemeMode } = useTheme();
  const { language } = useLanguage();

  const isDark = themeMode === 'DARK';
  const activeLang = INDIAN_LANGUAGES.find((l) => l.code === language) || INDIAN_LANGUAGES[0];

  const toggleAnim = useRef(new Animated.Value(isDark ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(toggleAnim, {
      toValue: isDark ? 1 : 0,
      friction: 7,
      tension: 65,
      useNativeDriver: true,
    }).start();
  }, [isDark, toggleAnim]);

  const handleToggleTheme = () => {
    setThemeMode(isDark ? 'LIGHT' : 'DARK');
  };

  const thumbTranslateX = toggleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 30],
  });

  return (
    <View
      style={[
        styles.navbar,
        {
          backgroundColor: isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.94)',
          borderBottomColor: isDark ? 'rgba(51, 65, 85, 0.7)' : 'rgba(226, 232, 240, 0.9)',
        },
        Platform.OS === 'web' && ({ backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50 } as any),
      ]}
    >
      <View style={styles.innerContainer}>
        {/* Left Section: Logo + Brand + Subtitle */}
        <View style={styles.leftSection}>
          <View style={styles.brandRow}>
            <View style={[styles.logoRing, { backgroundColor: isDark ? '#064E3B' : '#DCFCE7' }]}>
              <Image
                source={require('../../../assets/logo.png')}
                style={styles.logoImage}
                resizeMode="cover"
              />
            </View>
            <Text style={[styles.brandName, { color: isDark ? '#4ADE80' : '#064E3B' }]}>
              OJAS
            </Text>
          </View>

          {!isCompact && (
            <>
              <View
                style={[
                  styles.divider,
                  { backgroundColor: isDark ? '#334155' : '#CBD5E1' },
                ]}
              />
              <View style={styles.subtitleBlock}>
                <Text
                  style={[styles.subtitleMain, { color: theme.textPrimary }]}
                  numberOfLines={1}
                >
                  Solar-Powered Smart Mini Cold Storage System
                </Text>
                <Text
                  style={[styles.subtitleSupport, { color: theme.textMuted }]}
                  numberOfLines={1}
                >
                  Fresh Vegetables in North Eastern Region (NER)
                </Text>
              </View>
            </>
          )}
        </View>

        {/* Right Section: Light/Dark Toggle + Language Selector */}
        <View style={styles.rightSection}>
          {/* Pill Light/Dark Theme Toggle */}
          <TouchableOpacity
            onPress={handleToggleTheme}
            activeOpacity={0.85}
            accessibilityRole="switch"
            accessibilityState={{ checked: isDark }}
            accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            style={[
              styles.themeToggleTrack,
              {
                backgroundColor: isDark ? '#0F172A' : '#F1F5F9',
                borderColor: isDark ? '#334155' : '#E2E8F0',
              },
            ]}
          >
            {/* Background Icons */}
            <View style={styles.toggleIconsRow}>
              <View style={styles.toggleIconSlot}>
                <Sun
                  size={14}
                  color={isDark ? '#64748B' : '#F59E0B'}
                  strokeWidth={2.4}
                />
              </View>
              <View style={styles.toggleIconSlot}>
                <Moon
                  size={14}
                  color={isDark ? '#38BDF8' : '#16A34A'}
                  strokeWidth={2.4}
                />
              </View>
            </View>

            {/* Sliding Thumb */}
            <Animated.View
              style={[
                styles.toggleThumb,
                {
                  backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                  borderColor: isDark ? '#38BDF8' : '#16A34A',
                  transform: [{ translateX: thumbTranslateX }],
                },
              ]}
            >
              {isDark ? (
                <Moon size={13} color="#38BDF8" strokeWidth={2.5} />
              ) : (
                <Sun size={13} color="#F59E0B" strokeWidth={2.5} />
              )}
            </Animated.View>
          </TouchableOpacity>

          {/* Language Selector Button */}
          <TouchableOpacity
            onPress={onOpenLanguageModal}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Select language"
            style={[
              styles.langButton,
              {
                backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                borderColor: isDark ? '#334155' : '#E2E8F0',
              },
            ]}
          >
            <Globe size={15} color={isDark ? '#38BDF8' : '#16A34A'} strokeWidth={2.2} />
            <Text style={[styles.langText, { color: theme.textPrimary }]} numberOfLines={1}>
              {isCompact ? activeLang.code.toUpperCase() : activeLang.nativeName.split(' ')[0]}
            </Text>
            <ChevronDown size={14} color={theme.textMuted} strokeWidth={2.2} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Mobile Compact Subtitle Bar */}
      {isCompact && (
        <View style={styles.mobileSubtitleBar}>
          <Text style={[styles.mobileSubtitleText, { color: theme.textMuted }]} numberOfLines={1}>
            Solar-Powered Smart Mini Cold Storage • NER Fresh Vegetables
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    width: '100%',
    borderBottomWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  innerContainer: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
    gap: 14,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoRing: {
    width: 36,
    height: 36,
    borderRadius: 10,
    padding: 3,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logoImage: {
    width: 30,
    height: 30,
    borderRadius: 8,
  },
  brandName: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  divider: {
    width: 1,
    height: 28,
  },
  subtitleBlock: {
    flex: 1,
    minWidth: 0,
  },
  subtitleMain: {
    fontSize: 13.5,
    fontWeight: '700',
    letterSpacing: -0.1,
  },
  subtitleSupport: {
    fontSize: 11.5,
    fontWeight: '500',
    marginTop: 1,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  themeToggleTrack: {
    width: 60,
    height: 32,
    borderRadius: 999,
    borderWidth: 1,
    justifyContent: 'center',
    position: 'relative',
  },
  toggleIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
  },
  toggleIconSlot: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleThumb: {
    position: 'absolute',
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  langButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 12,
    height: 34,
    borderRadius: 999,
    borderWidth: 1,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  langText: {
    fontSize: 13,
    fontWeight: '600',
  },
  mobileSubtitleBar: {
    marginTop: 6,
    paddingTop: 4,
    alignItems: 'center',
  },
  mobileSubtitleText: {
    fontSize: 11,
    fontWeight: '500',
  },
});
