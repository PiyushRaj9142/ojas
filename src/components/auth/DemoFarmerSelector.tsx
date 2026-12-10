import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { User, Zap } from 'lucide-react-native';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { UserProfile } from '../../types/user';
import { REGISTERED_USERS, isDemoEnvironment } from '../../data/mockUsers';

interface DemoFarmerSelectorProps {
  selectedIdentifier: string;
  onSelectDemo: (user: UserProfile) => void;
}

const CHIP_PALETTES = [
  { bg: '#DBEAFE', border: '#93C5FD', text: '#1E40AF', darkBg: 'rgba(29, 78, 216, 0.22)', darkBorder: '#3B82F6', darkText: '#93C5FD' },
  { bg: '#EDE9FE', border: '#C4B5FD', text: '#5B21B6', darkBg: 'rgba(109, 40, 217, 0.22)', darkBorder: '#8B5CF6', darkText: '#DDD6FE' },
  { bg: '#FEF3C7', border: '#FCD34D', text: '#92400E', darkBg: 'rgba(217, 119, 6, 0.22)', darkBorder: '#F59E0B', darkText: '#FDE68A' },
  { bg: '#DCFCE7', border: '#86EFAC', text: '#166534', darkBg: 'rgba(22, 163, 74, 0.22)', darkBorder: '#22C55E', darkText: '#BBF7D0' },
];

export default function DemoFarmerSelector({ selectedIdentifier, onSelectDemo }: DemoFarmerSelectorProps) {
  const { theme, themeMode } = useTheme();
  const { t } = useLanguage();
  const isDark = themeMode === 'DARK';

  if (!isDemoEnvironment()) {
    return null;
  }

  const demoUsers = REGISTERED_USERS.slice(0, 4);

  return (
    <View style={styles.container}>
      {/* OR Divider */}
      <View style={styles.dividerRow}>
        <View style={[styles.dividerLine, { backgroundColor: isDark ? '#334155' : '#E2E8F0' }]} />
        <Text style={[styles.dividerText, { color: theme.textMuted }]}>OR</Text>
        <View style={[styles.dividerLine, { backgroundColor: isDark ? '#334155' : '#E2E8F0' }]} />
      </View>

      {/* Heading */}
      <View style={styles.headerRow}>
        <Zap size={13} color="#F59E0B" fill="#F59E0B" />
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          {t('demoFarmers' as any, 'Quick Demo Farmers (1-Tap Fill)')}
        </Text>
      </View>

      {/* Profile Chips */}
      <View style={styles.chipsGrid}>
        {demoUsers.map((u, idx) => {
          const palette = CHIP_PALETTES[idx % CHIP_PALETTES.length];
          const isSelected =
            selectedIdentifier.trim().toLowerCase() === u.coldStorageId.toLowerCase() ||
            selectedIdentifier.trim() === u.mobile;

          return (
            <TouchableOpacity
              key={u.id}
              onPress={() => onSelectDemo(u)}
              activeOpacity={0.78}
              accessibilityRole="button"
              accessibilityLabel={`Fill demo farmer ${u.name.split(' ')[0]} ${u.coldStorageId}`}
              style={[
                styles.chip,
                {
                  backgroundColor: isDark ? palette.darkBg : palette.bg,
                  borderColor: isSelected
                    ? isDark
                      ? '#38BDF8'
                      : '#16A34A'
                    : isDark
                    ? palette.darkBorder
                    : palette.border,
                  borderWidth: isSelected ? 2 : 1,
                },
              ]}
            >
              <User
                size={13}
                color={isDark ? palette.darkText : palette.text}
                strokeWidth={2.3}
              />
              <Text
                style={[
                  styles.chipText,
                  { color: isDark ? palette.darkText : palette.text },
                ]}
                numberOfLines={1}
              >
                {u.name.split(' ')[0]} ({u.coldStorageId})
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 14,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginBottom: 10,
  },
  title: {
    fontSize: 12,
    fontWeight: '700',
  },
  chipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 999,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
