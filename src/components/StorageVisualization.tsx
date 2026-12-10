import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, AccessibilityInfo } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';

interface StorageVisualizationProps {
  temperature: number;
  humidity: number;
  capacityUsedPercentage: number;
  capacityUsedKg: number;
  capacityMaxKg: number;
}

export default function StorageVisualization({
  temperature,
  humidity,
  capacityUsedPercentage,
  capacityUsedKg,
  capacityMaxKg,
}: StorageVisualizationProps) {
  const { theme, themeMode } = useTheme();
  const { t } = useLanguage();
  const isDark = themeMode === 'DARK';

  const [reduceMotion, setReduceMotion] = useState(false);
  const progressAnim = useRef(new Animated.Value(capacityUsedPercentage)).current;

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => setReduceMotion(enabled))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      progressAnim.setValue(capacityUsedPercentage);
      return;
    }
    Animated.timing(progressAnim, {
      toValue: capacityUsedPercentage,
      duration: 450,
      useNativeDriver: false,
    }).start();
  }, [capacityUsedPercentage, reduceMotion, progressAnim]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  const zones = [
    {
      id: 'z1',
      name: t('zoneAUpper', 'Zone A (Upper Shelf - Tomatoes)'),
      temp: '5.2°C',
      ideal: `${t('cropTomato', 'Tomatoes')}, Brinjals`,
      color: '#EF4444',
      tintBg: isDark ? 'rgba(239, 68, 68, 0.08)' : '#FEF2F2',
      pillBg: isDark ? 'rgba(239, 68, 68, 0.16)' : '#FEE2E2',
      produceEmoji: '🍅',
      crates: 4,
    },
    {
      id: 'z2',
      name: t('zoneBMiddle', 'Zone B (Middle Shelf - Carrots/Capsicum)'),
      temp: '4.7°C',
      ideal: `${t('cropCarrot', 'Carrots')}, Capsicum, Beans`,
      color: '#16A34A',
      tintBg: isDark ? 'rgba(22, 163, 74, 0.08)' : '#F0FDF4',
      pillBg: isDark ? 'rgba(22, 163, 74, 0.16)' : '#DCFCE7',
      produceEmoji: '🥕',
      crates: 5,
    },
    {
      id: 'z3',
      name: t('zoneCLower', 'Zone C (Lower Cold Core - Leafy Greens)'),
      temp: '2.8°C',
      ideal: `${t('cropPeas', 'Green Peas')}, ${t('cropCauliflower', 'Cauliflower')}`,
      color: '#0284C7',
      tintBg: isDark ? 'rgba(2, 132, 199, 0.08)' : '#EFF6FF',
      pillBg: isDark ? 'rgba(2, 132, 199, 0.16)' : '#DBEAFE',
      produceEmoji: '🥬',
      crates: 3,
    },
  ];

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
          shadowColor: theme.shadowColor,
        },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View
            style={[
              styles.headerIconBox,
              { backgroundColor: isDark ? 'rgba(22, 163, 74, 0.16)' : '#F0FDF4' },
            ]}
          >
            <MaterialCommunityIcons name="layers-triple-outline" size={18} color="#16A34A" />
          </View>
          <Text style={[styles.title, { color: theme.textPrimary }]}>
            {t('microClimateRacks', 'Micro-Climate Chamber Racks')}
          </Text>
        </View>
        <View
          style={[
            styles.capacityBadge,
            {
              backgroundColor: isDark ? 'rgba(22, 163, 74, 0.16)' : '#F0FDF4',
              borderColor: isDark ? 'rgba(34, 197, 94, 0.25)' : '#DCFCE7',
            },
          ]}
        >
          <MaterialCommunityIcons name="package-variant-closed" size={12} color="#16A34A" />
          <Text style={[styles.capacityText, { color: isDark ? '#4ADE80' : '#15803D' }]}>
            {capacityUsedKg} / {capacityMaxKg} kg ({capacityUsedPercentage}%)
          </Text>
        </View>
      </View>

      {/* Progress Capacity Bar */}
      <View style={[styles.capacityBarContainer, { backgroundColor: theme.backgroundSubtle }]}>
        <Animated.View
          style={[
            styles.capacityBarFill,
            { width: progressWidth, backgroundColor: '#16A34A' },
          ]}
        />
      </View>

      {/* 3 Physical Racks Visual */}
      <View style={styles.racksContainer}>
        {zones.map((zone) => (
          <View
            key={zone.id}
            style={[
              styles.rackRow,
              {
                backgroundColor: zone.tintBg,
                borderColor: theme.border,
                borderLeftColor: zone.color,
              },
            ]}
          >
            <View style={styles.rackLeft}>
              <View style={styles.rackTitleRow}>
                <View style={[styles.rackDot, { backgroundColor: zone.color }]} />
                <Text style={[styles.rackName, { color: theme.textPrimary }]} numberOfLines={1}>
                  {zone.name}
                </Text>
              </View>
              <Text style={[styles.rackIdeal, { color: theme.textMuted }]} numberOfLines={1}>
                Crop Inventory: {zone.ideal}
              </Text>
            </View>

            <Text style={styles.produceEmoji}>{zone.produceEmoji}</Text>

            <View style={styles.rackRight}>
              <View style={[styles.tempPill, { backgroundColor: zone.pillBg }]}>
                <MaterialCommunityIcons name="thermometer" size={12} color={zone.color} />
                <Text style={[styles.rackTemp, { color: zone.color }]}>{zone.temp}</Text>
              </View>
              <Text style={[styles.rackCrates, { color: theme.textSecondary }]}>
                {zone.crates} {t('crates', 'Crates')}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 10,
    elevation: 1,
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    gap: 8,
    flexWrap: 'wrap',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerIconBox: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 14.5,
    fontWeight: '800',
  },
  capacityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  capacityText: {
    fontSize: 11,
    fontWeight: '700',
  },
  capacityBarContainer: {
    height: 7,
    borderRadius: 999,
    overflow: 'hidden',
    marginBottom: 14,
  },
  capacityBarFill: {
    height: '100%',
    borderRadius: 999,
  },
  racksContainer: {
    gap: 9,
  },
  rackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderLeftWidth: 3.5,
    gap: 10,
  },
  rackLeft: {
    flex: 1,
    minWidth: 0,
    gap: 3,
  },
  rackTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rackDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  rackName: {
    fontSize: 12.5,
    fontWeight: '700',
    flex: 1,
  },
  rackIdeal: {
    fontSize: 11,
    paddingLeft: 12,
  },
  produceEmoji: {
    fontSize: 18,
  },
  rackRight: {
    alignItems: 'flex-end',
    gap: 3,
  },
  tempPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
  rackTemp: {
    fontSize: 12,
    fontWeight: '800',
  },
  rackCrates: {
    fontSize: 10.5,
    fontWeight: '600',
  },
});
