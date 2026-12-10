import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Animated,
  AccessibilityInfo,
} from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';
import { SensorTelemetry } from '../types/sensor';
import StorageVisualization from '../components/StorageVisualization';
import StatusBadge from '../components/StatusBadge';

interface ColdStorageScreenProps {
  telemetry: SensorTelemetry;
  onTriggerTurbo?: () => void;
  language?: string;
}

export default function ColdStorageScreen({
  telemetry,
  onTriggerTurbo,
  language: propLanguage,
}: ColdStorageScreenProps) {
  const { theme, themeMode } = useTheme();
  const { language: ctxLanguage, t } = useLanguage();
  const language = propLanguage || ctxLanguage;
  const isDark = themeMode === 'DARK';

  const [targetTemp, setTargetTemp] = useState(4.5);
  const [ventMode, setVentMode] = useState<'ECO' | 'NORMAL' | 'BOOST'>('NORMAL');
  const [reduceMotion, setReduceMotion] = useState(false);

  const tempPulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => setReduceMotion(enabled))
      .catch(() => {});
  }, []);

  const triggerTempFeedback = () => {
    if (reduceMotion) return;
    Animated.sequence([
      Animated.timing(tempPulseAnim, {
        toValue: 1.07,
        duration: 110,
        useNativeDriver: true,
      }),
      Animated.timing(tempPulseAnim, {
        toValue: 1,
        duration: 140,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleStepTemp = (delta: number) => {
    setTargetTemp((prev) => {
      const next = delta < 0
        ? Math.max(1.5, +(prev + delta).toFixed(1))
        : Math.min(12.0, +(prev + delta).toFixed(1));
      return next;
    });
    triggerTempFeedback();
  };

  const handleTurboBoost = () => {
    setTargetTemp(2.8);
    setVentMode('BOOST');
    triggerTempFeedback();
    if (onTriggerTurbo) onTriggerTurbo();
    Alert.alert('Turbo Pulldown Active', 'Target chamber set to 2.8°C with maximum fan velocity.');
  };

  const liveTempColor =
    telemetry.temperature <= 5.5
      ? '#16A34A'
      : telemetry.temperature <= 7.0
      ? '#F59E0B'
      : '#EF4444';

  const sections = [
    {
      id: 'env',
      title: t('envMonitoring', '1. Environment Monitoring'),
      icon: 'sprout-outline',
      accentColor: '#16A34A',
      accentBg: isDark ? 'rgba(22, 163, 74, 0.16)' : '#F0FDF4',
      items: [
        { label: t('coreTemp', 'Core Temperature'), value: `${telemetry.temperature.toFixed(1)}°C`, status: 'OPTIMAL' as const, rowIcon: 'thermometer', iconColor: '#0284C7' },
        { label: t('relHumidity', 'Relative Humidity'), value: `${telemetry.humidity}%`, status: 'NORMAL' as const, rowIcon: 'water-percent', iconColor: '#0EA5E9' },
        { label: t('ethyleneLevel', 'Ethylene Level'), value: `${telemetry.ethylenePpm} ppm`, status: 'OPTIMAL' as const, rowIcon: 'flask-outline', iconColor: '#16A34A' },
        { label: t('ambientTemp', 'Ambient Temp'), value: '31.4°C', status: 'NORMAL' as const, rowIcon: 'weather-sunny', iconColor: '#F59E0B' },
      ],
    },
    {
      id: 'cooling',
      title: t('coolingSubsystem', '2. Cooling & Compressor Subsystem'),
      icon: 'snowflake',
      accentColor: '#0284C7',
      accentBg: isDark ? 'rgba(2, 132, 199, 0.16)' : '#EFF6FF',
      items: [
        { label: t('coolingStatus', 'Cooling Compressor'), value: telemetry.coolingCompressorState, status: 'OPTIMAL' as const, rowIcon: 'cog-outline', iconColor: '#0284C7' },
        { label: t('powerConsumption', 'Power Consumption'), value: `${telemetry.powerConsumptionKw} kW`, status: 'NORMAL' as const, rowIcon: 'lightning-bolt-outline', iconColor: '#0284C7' },
        { label: t('airflowRate', 'Airflow Velocity'), value: ventMode === 'BOOST' ? '100% (High)' : '65% (Normal)', status: 'OPTIMAL' as const, rowIcon: 'weather-windy', iconColor: '#16A34A' },
        { label: t('defrostCycle', 'Defrost Cycle'), value: 'Auto (6h)', status: 'NORMAL' as const, rowIcon: 'timer-outline', iconColor: '#0284C7' },
      ],
    },
    {
      id: 'energy',
      title: t('cleanEnergyLink', '3. Hybrid Clean Energy Link'),
      icon: 'leaf',
      accentColor: '#16A34A',
      accentBg: isDark ? 'rgba(22, 163, 74, 0.16)' : '#F0FDF4',
      items: [
        { label: t('windGeneration', 'Wind Power Generation'), value: `${telemetry.windGenerationKw} kW`, status: 'OPTIMAL' as const, rowIcon: 'wind-turbine', iconColor: '#F59E0B' },
        { label: t('batterySoc', 'Battery Reserve (SOC)'), value: `${telemetry.batteryLevel}%`, status: 'OPTIMAL' as const, rowIcon: 'battery-charging-80', iconColor: '#16A34A' },
        { label: t('gridIndependence', 'Grid Dependency'), value: '0% (100% Off-Grid)', status: 'OPTIMAL' as const, rowIcon: 'solar-power-variant-outline', iconColor: '#F59E0B' },
        { label: t('autonomousBackup', 'Autonomous Backup'), value: '36.5 Hours', status: 'OPTIMAL' as const, rowIcon: 'clock-check-outline', iconColor: '#16A34A' },
      ],
    },
    {
      id: 'health',
      title: t('systemHealthSec', '4. System Structural Health'),
      icon: 'shield-check',
      accentColor: '#16A34A',
      accentBg: isDark ? 'rgba(22, 163, 74, 0.16)' : '#F0FDF4',
      items: [
        { label: t('insulation', 'Insulation Integrity'), value: '100mm PUF (Optimal)', status: 'OPTIMAL' as const, rowIcon: 'wall', iconColor: '#16A34A' },
        { label: t('doorSeal', 'Door Seal Gasket'), value: 'Closed & Sealed', status: 'OPTIMAL' as const, rowIcon: 'door-closed-lock', iconColor: '#16A34A' },
        { label: t('sensorMeshOnline', 'IoT Sensor Mesh'), value: '6/6 Online (99.9%)', status: 'OPTIMAL' as const, rowIcon: 'access-point-network', iconColor: '#0284C7' },
        { label: t('systemSafe', 'Firmware Version'), value: 'v2.4.1 Hybrid Off-Grid', status: 'NORMAL' as const, rowIcon: 'chip', iconColor: '#64748B' },
      ],
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Title & Setpoint Control Card */}
      <View
        style={[
          styles.setpointCard,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
            shadowColor: theme.shadowColor,
          },
        ]}
      >
        <View style={styles.setpointHeader}>
          <View style={styles.setpointTitleWrap}>
            <View
              style={[
                styles.setpointIconBox,
                { backgroundColor: isDark ? 'rgba(22, 163, 74, 0.16)' : '#F0FDF4' },
              ]}
            >
              <MaterialCommunityIcons name="thermometer-lines" size={18} color="#16A34A" />
            </View>
            <View>
              <Text style={[styles.setpointSub, { color: theme.textMuted }]}>
                {t('appName', 'OJAS Smart Cold Storage')}
              </Text>
              <Text style={[styles.setpointTitle, { color: theme.textPrimary }]}>
                {t('chamberSetpoint', 'Chamber Setpoint')}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.currentTempBadge,
              {
                backgroundColor: isDark ? 'rgba(2, 132, 199, 0.16)' : '#EFF6FF',
                borderColor: isDark ? 'rgba(56, 189, 248, 0.3)' : '#DBEAFE',
              },
            ]}
          >
            <View style={[styles.liveDot, { backgroundColor: liveTempColor }]} />
            <Text style={[styles.currentTempLabel, { color: theme.textSecondary }]}>
              {t('liveTemp', 'Live Temp')}
            </Text>
            <Text style={[styles.currentTempValue, { color: isDark ? '#38BDF8' : '#0284C7' }]}>
              {telemetry.temperature.toFixed(1)}°C
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.targetAdjusterRow,
            {
              backgroundColor: isDark ? 'rgba(22, 163, 74, 0.10)' : '#F0FDF4',
              borderColor: isDark ? 'rgba(34, 197, 94, 0.25)' : '#DCFCE7',
            },
          ]}
        >
          <View>
            <Text style={[styles.targetLabel, { color: theme.textMuted }]}>
              {t('targetTemp', 'Target: 4.0°C – 6.0°C')}
            </Text>
            <Animated.Text
              style={[
                styles.targetValue,
                { color: theme.textPrimary, transform: [{ scale: tempPulseAnim }] },
              ]}
            >
              {targetTemp.toFixed(1)}°C
            </Animated.Text>
          </View>

          <View style={styles.stepper}>
            <TouchableOpacity
              style={[
                styles.stepBtn,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                },
              ]}
              onPress={() => handleStepTemp(-0.5)}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel="Decrease target temperature"
            >
              <Feather name="minus" size={18} color={theme.textPrimary} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.stepBtn, styles.stepBtnPlus]}
              onPress={() => handleStepTemp(0.5)}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Increase target temperature"
            >
              <Feather name="plus" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Turbo Pulldown Boost Button */}
        <TouchableOpacity
          style={styles.turboBtnWrap}
          onPress={handleTurboBoost}
          activeOpacity={0.86}
          accessibilityRole="button"
          accessibilityLabel="Trigger Turbo Pulldown"
        >
          <LinearGradient
            colors={['#15803D', '#16A34A', '#0284C7']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.turboBtn}
          >
            <MaterialCommunityIcons name="rocket-launch" size={16} color="#FFFFFF" />
            <Text style={styles.turboBtnText}>
              {ventMode === 'BOOST'
                ? `${t('turboBoost', 'Turbo Pulldown')} • Active (2.8°C)`
                : t('turboBoost', 'Turbo Pulldown')}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Interactive Micro-Climate 3-Rack Storage Visualization */}
      <StorageVisualization
        temperature={telemetry.temperature}
        humidity={telemetry.humidity}
        capacityUsedPercentage={telemetry.capacityUsedPercentage}
        capacityUsedKg={telemetry.capacityUsedKg}
        capacityMaxKg={telemetry.capacityMaxKg}
      />

      {/* 4 Detailed Subsystem Monitoring Sections */}
      {sections.map((sec) => (
        <View
          key={sec.id}
          style={[
            styles.sectionCard,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
              shadowColor: theme.shadowColor,
            },
          ]}
        >
          <View style={[styles.sectionHeader, { borderBottomColor: theme.borderLight }]}>
            <View style={styles.sectionTitleRow}>
              <View style={[styles.sectionIconBox, { backgroundColor: sec.accentBg }]}>
                <MaterialCommunityIcons name={sec.icon as any} size={16} color={sec.accentColor} />
              </View>
              <Text style={[styles.sectionCardTitle, { color: theme.textPrimary }]}>
                {sec.title}
              </Text>
            </View>
          </View>

          <View style={styles.sectionItemsList}>
            {sec.items.map((item, idx) => (
              <View
                key={idx}
                style={[
                  styles.itemRow,
                  idx < sec.items.length - 1 && {
                    borderBottomWidth: 1,
                    borderBottomColor: theme.borderLight,
                    paddingBottom: 9,
                  },
                ]}
              >
                <View style={styles.itemLeft}>
                  <MaterialCommunityIcons
                    name={item.rowIcon as any}
                    size={15}
                    color={item.iconColor}
                  />
                  <Text style={[styles.itemLabel, { color: theme.textSecondary }]}>
                    {item.label}
                  </Text>
                </View>
                <View style={styles.itemRight}>
                  <Text style={[styles.itemValue, { color: theme.textPrimary }]}>
                    {item.value}
                  </Text>
                  <StatusBadge status={item.status} />
                </View>
              </View>
            ))}
          </View>
        </View>
      ))}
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
  setpointCard: {
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 10,
    elevation: 1,
    marginBottom: 14,
  },
  setpointHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 8,
  },
  setpointTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    minWidth: 0,
  },
  setpointIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setpointSub: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  setpointTitle: {
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  currentTempBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  currentTempLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  currentTempValue: {
    fontSize: 13.5,
    fontWeight: '800',
  },
  targetAdjusterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
  },
  targetLabel: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  targetValue: {
    fontSize: 24,
    fontWeight: '800',
    marginTop: 2,
    letterSpacing: -0.3,
  },
  stepper: {
    flexDirection: 'row',
    gap: 8,
  },
  stepBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnPlus: {
    backgroundColor: '#16A34A',
    borderColor: '#16A34A',
  },
  turboBtnWrap: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  turboBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
  },
  turboBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  sectionCard: {
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 10,
    elevation: 1,
    marginBottom: 12,
  },
  sectionHeader: {
    marginBottom: 10,
    paddingBottom: 9,
    borderBottomWidth: 1,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  sectionIconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionCardTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  sectionItemsList: {
    gap: 9,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    minWidth: 0,
  },
  itemLabel: {
    fontSize: 12.5,
    fontWeight: '500',
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  itemValue: {
    fontSize: 12.5,
    fontWeight: '700',
  },
});
