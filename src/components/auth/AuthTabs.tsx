import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { User, UserPlus } from 'lucide-react-native';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';

interface AuthTabsProps {
  activeTab: 'LOGIN' | 'SIGNUP';
  onSelectTab: (tab: 'LOGIN' | 'SIGNUP') => void;
}

export default function AuthTabs({ activeTab, onSelectTab }: AuthTabsProps) {
  const { theme, themeMode } = useTheme();
  const { t } = useLanguage();
  const isDark = themeMode === 'DARK';

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isDark ? '#0F172A' : '#F1F5F9',
          borderColor: isDark ? '#334155' : '#E2E8F0',
        },
      ]}
      accessibilityRole="tablist"
    >
      <TouchableOpacity
        onPress={() => onSelectTab('LOGIN')}
        activeOpacity={0.85}
        accessibilityRole="tab"
        accessibilityState={{ selected: activeTab === 'LOGIN' }}
        style={[
          styles.tab,
          activeTab === 'LOGIN' && styles.activeTab,
          Platform.OS === 'web' && ({ transition: 'all 200ms ease' } as any),
        ]}
      >
        <User
          size={15}
          color={activeTab === 'LOGIN' ? '#FFFFFF' : theme.textSecondary}
          strokeWidth={2.3}
        />
        <Text
          style={[
            styles.tabText,
            { color: activeTab === 'LOGIN' ? '#FFFFFF' : theme.textSecondary },
            activeTab === 'LOGIN' && styles.activeTabText,
          ]}
        >
          {t('switchTabSignIn' as any, 'Sign In')}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => onSelectTab('SIGNUP')}
        activeOpacity={0.85}
        accessibilityRole="tab"
        accessibilityState={{ selected: activeTab === 'SIGNUP' }}
        style={[
          styles.tab,
          activeTab === 'SIGNUP' && styles.activeTab,
          Platform.OS === 'web' && ({ transition: 'all 200ms ease' } as any),
        ]}
      >
        <UserPlus
          size={15}
          color={activeTab === 'SIGNUP' ? '#FFFFFF' : theme.textSecondary}
          strokeWidth={2.3}
        />
        <Text
          style={[
            styles.tabText,
            { color: activeTab === 'SIGNUP' ? '#FFFFFF' : theme.textSecondary },
            activeTab === 'SIGNUP' && styles.activeTabText,
          ]}
        >
          {t('switchTabSignUp' as any, 'Sign Up')}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 4,
    marginBottom: 16,
    gap: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 10,
    borderRadius: 9,
  },
  activeTab: {
    backgroundColor: '#16A34A',
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 2,
  },
  tabText: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  activeTabText: {
    fontWeight: '700',
  },
});
