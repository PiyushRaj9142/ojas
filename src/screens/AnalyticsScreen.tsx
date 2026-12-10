import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  Animated,
  AccessibilityInfo,
  Platform,
} from 'react-native';
import {
  Thermometer,
  Droplets,
  Zap,
  Package,
  PiggyBank,
  ArrowUp,
  ArrowDown,
  Target,
  TrendingUp,
  Sprout,
  Layers,
  BarChart3,
  Leaf,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, {
  Path,
  Circle,
  Line,
  Rect,
  Text as SvgText,
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
} from 'react-native-svg';
import { useTheme } from '../theme/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';
import { MOCK_HOURLY_SENSOR_LOGS } from '../data/mockSensors';

type AnalyticsTab = 'TEMP' | 'HUMIDITY' | 'ENERGY' | 'STORAGE' | 'SAVINGS';

interface PointData {
  x: number;
  y: number;
  val: number;
  label: string;
}

function buildSmoothPath(pts: PointData[]): string {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

function MiniSparkline({
  values,
  color,
  gradId,
  width = 140,
  height = 34,
}: {
  values: number[];
  color: string;
  gradId: string;
  width?: number;
  height?: number;
}) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const padY = 5;
  const padX = 4;

  const pts: PointData[] = values.map((val, idx) => ({
    x: padX + (idx / Math.max(1, values.length - 1)) * (width - padX * 2),
    y: height - padY - ((val - min) / span) * (height - padY * 2),
    val,
    label: '',
  }));

  const pathD = buildSmoothPath(pts);
  const areaD = `${pathD} L ${pts[pts.length - 1].x} ${height} L ${pts[0].x} ${height} Z`;

  return (
    <Svg width={width} height={height}>
      <Defs>
        <SvgLinearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity="0.22" />
          <Stop offset="1" stopColor={color} stopOpacity="0.0" />
        </SvgLinearGradient>
      </Defs>
      <Path d={areaD} fill={`url(#${gradId})`} />
      <Path d={pathD} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Circle
        cx={pts[pts.length - 1].x}
        cy={pts[pts.length - 1].y}
        r={2.8}
        fill={color}
      />
    </Svg>
  );
}

export default function AnalyticsScreen() {
  const { width } = useWindowDimensions();
  const isCompact = width < 640;
  const isDesktop = width >= 900;

  const { theme, themeMode } = useTheme();
  const { t } = useLanguage();
  const isDark = themeMode === 'DARK';

  const [activeTab, setActiveTab] = useState<AnalyticsTab>('TEMP');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => setReduceMotion(enabled))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setHoveredIdx(null);
    if (reduceMotion) {
      fadeAnim.setValue(1);
      return;
    }
    fadeAnim.setValue(0.65);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 240,
      useNativeDriver: true,
    }).start();
  }, [activeTab, reduceMotion, fadeAnim]);

  const chartWidth = Math.max(280, Math.min(width - (isDesktop ? 96 : 64), 1080));
  const chartHeight = isCompact ? 195 : 225;
  const paddingLeft = 42;
  const paddingRight = 24;
  const paddingTop = 28;
  const paddingBottom = 28;

  const getChartConfig = () => {
    if (activeTab === 'TEMP') {
      const vals = MOCK_HOURLY_SENSOR_LOGS.map((l) => l.temp);
      return {
        vals,
        min: 3.5,
        max: 6.0,
        optMin: 4.0,
        optMax: 5.5,
        color: '#0284C7',
        unit: '°C',
        title: t('coreTemp24h', 'Core Temperature (Last 24 Hours)'),
        sub: `${t('optimalRange', 'Optimal Range')}: 4.0°C – 5.5°C`,
        legendLabel: 'Chamber Temperature',
        optLabel: 'Optimal Range (4.0°C – 5.5°C)',
        yTicks: [6.0, 5.5, 5.0, 4.5, 4.0, 3.5],
      };
    }
    if (activeTab === 'HUMIDITY') {
      const vals = MOCK_HOURLY_SENSOR_LOGS.map((l) => l.humidity);
      return {
        vals,
        min: 60,
        max: 85,
        optMin: 70,
        optMax: 80,
        color: '#0EA5E9',
        unit: '%',
        title: t('relHumidity24h', 'Relative Humidity RH (Last 24 Hours)'),
        sub: `${t('optimalRange', 'Optimal Range')}: 70% – 80%`,
        legendLabel: 'Relative Humidity',
        optLabel: 'Optimal Range (70% – 80%)',
        yTicks: [85, 80, 75, 70, 65, 60],
      };
    }
    if (activeTab === 'ENERGY') {
      const vals = MOCK_HOURLY_SENSOR_LOGS.map((l) => l.generationKw);
      return {
        vals,
        min: 0.5,
        max: 4.0,
        optMin: 1.5,
        optMax: 3.5,
        color: '#F59E0B',
        unit: 'kW',
        title: t('windGenHourly', 'Hourly Clean Wind Generation'),
        sub: 'Peak: 3.1 kW (12:00 PM)',
        legendLabel: 'Wind Generation',
        optLabel: 'Target Output (1.5 – 3.5 kW)',
        yTicks: [4.0, 3.3, 2.6, 1.9, 1.2, 0.5],
      };
    }
    const vals = [62, 64, 65, 68, 68];
    return {
      vals,
      min: 50,
      max: 100,
      optMin: 60,
      optMax: 85,
      color: '#16A34A',
      unit: '%',
      title: t('storageCapUtil', 'Storage Capacity Utilization'),
      sub: 'Current: 342 kg / 500 kg',
      legendLabel: 'Capacity Utilization',
      optLabel: 'Safe Load Zone (60% – 85%)',
      yTicks: [100, 90, 80, 70, 60, 50],
    };
  };

  const config = getChartConfig();
  const plotWidth = chartWidth - paddingLeft - paddingRight;
  const plotHeight = chartHeight - paddingTop - paddingBottom;

  const yForValue = (v: number) =>
    paddingTop + (1 - (v - config.min) / (config.max - config.min)) * plotHeight;

  const points: PointData[] = config.vals.map((val, idx) => {
    const x = paddingLeft + (idx / Math.max(1, config.vals.length - 1)) * plotWidth;
    const y = yForValue(val);
    const label = MOCK_HOURLY_SENSOR_LOGS[idx]?.time || `D${idx + 1}`;
    return { x, y, val, label };
  });

  const pathD = buildSmoothPath(points);
  const areaD = `${pathD} L ${points[points.length - 1].x} ${chartHeight - paddingBottom} L ${points[0].x} ${chartHeight - paddingBottom} Z`;

  const optTopY = yForValue(config.optMax);
  const optBottomY = yForValue(config.optMin);

  // Dynamic Summary Metrics from actual dataset
  const currentVal = config.vals[config.vals.length - 1];
  const maxVal = Math.max(...config.vals);
  const minVal = Math.min(...config.vals);
  const avgVal = config.vals.reduce((sum, v) => sum + v, 0) / config.vals.length;
  const formatMetric = (v: number) =>
    activeTab === 'HUMIDITY' || activeTab === 'STORAGE' ? `${Math.round(v)}${config.unit}` : `${v.toFixed(1)}${config.unit}`;

  // Highlighted point (either hovered/tapped or peak value)
  const peakIdx = config.vals.indexOf(maxVal);
  const activePointIdx = hoveredIdx !== null ? hoveredIdx : peakIdx;
  const activePoint = points[activePointIdx];
  const isOutOfRange = (v: number) => v < config.optMin || v > config.optMax;

  const tabs = [
    {
      id: 'TEMP' as const,
      label: t('tempTab', 'Temp').replace('🌡', '').trim(),
      icon: (active: boolean) => <Thermometer size={14} color={active ? '#FFFFFF' : '#EF4444'} strokeWidth={2.3} />,
    },
    {
      id: 'HUMIDITY' as const,
      label: t('humidityTab', 'Humidity').replace('💧', '').trim(),
      icon: (active: boolean) => <Droplets size={14} color={active ? '#FFFFFF' : '#0284C7'} strokeWidth={2.3} />,
    },
    {
      id: 'ENERGY' as const,
      label: t('energyTab', 'Energy').replace('⚡', '').trim(),
      icon: (active: boolean) => <Zap size={14} color={active ? '#FFFFFF' : '#F59E0B'} strokeWidth={2.3} />,
    },
    {
      id: 'STORAGE' as const,
      label: t('storageTab', 'Storage').replace('📦', '').trim(),
      icon: (active: boolean) => <Package size={14} color={active ? '#FFFFFF' : '#B45309'} strokeWidth={2.3} />,
    },
    {
      id: 'SAVINGS' as const,
      label: t('savingsTab', 'Savings').replace('💰', '').trim(),
      icon: (active: boolean) => <PiggyBank size={14} color={active ? '#FFFFFF' : '#16A34A'} strokeWidth={2.3} />,
    },
  ];

  const summaryCards = [
    {
      label: activeTab === 'TEMP' ? 'Current Temp' : 'Current',
      value: formatMetric(currentVal),
      icon: <Thermometer size={15} color="#16A34A" strokeWidth={2.2} />,
      bg: isDark ? 'rgba(22, 163, 74, 0.14)' : '#F0FDF4',
      border: isDark ? 'rgba(34, 197, 94, 0.25)' : '#DCFCE7',
    },
    {
      label: 'Max (24h)',
      value: formatMetric(maxVal),
      icon: <ArrowUp size={15} color="#8B5CF6" strokeWidth={2.3} />,
      bg: isDark ? 'rgba(139, 92, 246, 0.14)' : '#F3E8FF',
      border: isDark ? 'rgba(139, 92, 246, 0.25)' : '#E9D5FF',
    },
    {
      label: 'Min (24h)',
      value: formatMetric(minVal),
      icon: <ArrowDown size={15} color="#0284C7" strokeWidth={2.3} />,
      bg: isDark ? 'rgba(2, 132, 199, 0.14)' : '#E0F2FE',
      border: isDark ? 'rgba(56, 189, 248, 0.25)' : '#BAE6FD',
    },
    {
      label: 'Avg (24h)',
      value: formatMetric(avgVal),
      icon: <Target size={15} color="#059669" strokeWidth={2.2} />,
      bg: isDark ? 'rgba(5, 150, 105, 0.14)' : '#ECFDF5',
      border: isDark ? 'rgba(16, 185, 129, 0.25)' : '#A7F3D0',
    },
  ];

  const savingsRows = [
    {
      id: 'electricity',
      title: t('cleanElectricitySaved', 'Clean Electricity Saved'),
      sub: t('offgridRenewable', '34.8 kWh off-grid renewable energy'),
      amount: '+₹8,850/mo',
      color: '#16A34A',
      iconBg: isDark ? 'rgba(22, 163, 74, 0.16)' : '#DCFCE7',
      badgeBg: isDark ? 'rgba(22, 163, 74, 0.16)' : '#DCFCE7',
      icon: <Sprout size={18} color="#16A34A" strokeWidth={2.2} />,
      sparkValues: MOCK_HOURLY_SENSOR_LOGS.map((l) => l.generationKw),
      gradId: 'sparkGreen',
    },
    {
      id: 'spoilage',
      title: t('spoilagePrevented', 'Post-Harvest Spoilage Prevented'),
      sub: t('spoilageReductionSub', '85% reduction in crop rot & weight loss'),
      amount: '+₹14,200/mo',
      color: '#0284C7',
      iconBg: isDark ? 'rgba(2, 132, 199, 0.16)' : '#E0F2FE',
      badgeBg: isDark ? 'rgba(2, 132, 199, 0.16)' : '#E0F2FE',
      icon: <Layers size={18} color="#0284C7" strokeWidth={2.2} />,
      sparkValues: MOCK_HOURLY_SENSOR_LOGS.map((l) => l.humidity),
      gradId: 'sparkBlue',
    },
    {
      id: 'arbitrage',
      title: t('arbitragePriceGain', 'Arbitrage Market Price Gain'),
      sub: t('arbitrageSub', 'Selling at peak prices after 5-7 days cold store'),
      amount: '+₹9,400/mo',
      color: '#8B5CF6',
      iconBg: isDark ? 'rgba(139, 92, 246, 0.16)' : '#F3E8FF',
      badgeBg: isDark ? 'rgba(139, 92, 246, 0.16)' : '#F3E8FF',
      icon: <BarChart3 size={18} color="#8B5CF6" strokeWidth={2.2} />,
      sparkValues: MOCK_HOURLY_SENSOR_LOGS.map((l) => l.batteryLevel),
      gradId: 'sparkPurple',
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDark ? theme.background : '#F5F8FC' }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* 5 Analytic Category Pill Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsScroll}
        contentContainerStyle={styles.tabsContent}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              style={[
                styles.tabChip,
                {
                  backgroundColor: isActive ? '#16A34A' : theme.card,
                  borderColor: isActive ? '#16A34A' : theme.border,
                },
                isActive && styles.tabChipActiveShadow,
              ]}
              onPress={() => setActiveTab(tab.id)}
              activeOpacity={0.82}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
            >
              {tab.icon(isActive)}
              <Text
                style={[
                  styles.tabText,
                  { color: isActive ? '#FFFFFF' : theme.textSecondary },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Main Interactive SVG Chart Card */}
      {activeTab !== 'SAVINGS' && (
        <Animated.View
          style={[
            styles.chartCard,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
              shadowColor: theme.shadowColor,
              opacity: fadeAnim,
            },
          ]}
        >
          {/* Header + 4 Summary Cards */}
          <View style={[styles.chartTopRow, isCompact && styles.chartTopRowCompact]}>
            <View style={styles.chartTitleGroup}>
              <View
                style={[
                  styles.chartIconBox,
                  { backgroundColor: isDark ? 'rgba(22, 163, 74, 0.16)' : '#DCFCE7' },
                ]}
              >
                <Thermometer size={20} color="#16A34A" strokeWidth={2.2} />
              </View>
              <View>
                <Text style={[styles.chartTitle, { color: theme.textPrimary }]}>
                  {config.title}
                </Text>
                <Text style={[styles.chartSub, { color: theme.textMuted }]}>
                  {config.sub}
                </Text>
              </View>
            </View>

            {/* 4 Compact Summary Metric Cards */}
            <View style={[styles.summaryGrid, isCompact && styles.summaryGridCompact]}>
              {summaryCards.map((sc, i) => (
                <View
                  key={i}
                  style={[
                    styles.summaryCard,
                    { backgroundColor: sc.bg, borderColor: sc.border },
                    isCompact && styles.summaryCardCompact,
                  ]}
                >
                  {sc.icon}
                  <View>
                    <Text style={[styles.summaryValue, { color: theme.textPrimary }]}>
                      {sc.value}
                    </Text>
                    <Text style={[styles.summaryLabel, { color: theme.textMuted }]}>
                      {sc.label}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Interactive Tooltip Banner when a point is selected/hovered */}
          {activePoint && (
            <View
              style={[
                styles.tooltipBar,
                {
                  backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={[styles.tooltipText, { color: theme.textSecondary }]}>
                Time: <Text style={{ color: theme.textPrimary, fontWeight: '800' }}>{activePoint.label}</Text>
              </Text>
              <Text style={[styles.tooltipText, { color: theme.textSecondary }]}>
                Reading: <Text style={{ color: config.color, fontWeight: '800' }}>{activePoint.val}{config.unit}</Text>
              </Text>
              <View
                style={[
                  styles.tooltipStatusPill,
                  {
                    backgroundColor: isOutOfRange(activePoint.val)
                      ? isDark ? 'rgba(245, 158, 11, 0.2)' : '#FEF3C7'
                      : isDark ? 'rgba(22, 163, 74, 0.2)' : '#DCFCE7',
                  },
                ]}
              >
                <Text
                  style={{
                    fontSize: 10.5,
                    fontWeight: '800',
                    color: isOutOfRange(activePoint.val) ? '#D97706' : '#16A34A',
                  }}
                >
                  {isOutOfRange(activePoint.val) ? 'DEVIATION' : 'OPTIMAL'}
                </Text>
              </View>
            </View>
          )}

          {/* SVG Line Chart */}
          <View style={styles.svgWrapper}>
            <Svg width={chartWidth} height={chartHeight}>
              <Defs>
                <SvgLinearGradient id="analyticsGrad" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor={config.color} stopOpacity="0.28" />
                  <Stop offset="1" stopColor={config.color} stopOpacity="0.02" />
                </SvgLinearGradient>
              </Defs>

              {/* Shaded Optimal Range Band */}
              <Rect
                x={paddingLeft}
                y={optTopY}
                width={plotWidth}
                height={Math.max(4, optBottomY - optTopY)}
                fill="#16A34A"
                opacity={isDark ? 0.14 : 0.08}
              />

              {/* Horizontal Grid Lines + Y-Axis Labels */}
              {config.yTicks.map((tick, i) => {
                const y = yForValue(tick);
                return (
                  <React.Fragment key={i}>
                    <Line
                      x1={paddingLeft}
                      y1={y}
                      x2={chartWidth - paddingRight}
                      y2={y}
                      stroke={theme.border}
                      strokeWidth={1}
                    />
                    <SvgText
                      x={paddingLeft - 6}
                      y={y + 3}
                      fontSize="9.5"
                      fill={theme.textMuted}
                      textAnchor="end"
                    >
                      {activeTab === 'HUMIDITY' || activeTab === 'STORAGE'
                        ? `${tick}${config.unit}`
                        : `${tick.toFixed(1)}${config.unit}`}
                    </SvgText>
                  </React.Fragment>
                );
              })}

              {/* Dashed Optimal Range Threshold Lines */}
              <Line
                x1={paddingLeft}
                y1={optTopY}
                x2={chartWidth - paddingRight}
                y2={optTopY}
                stroke="#16A34A"
                strokeWidth={1.2}
                strokeDasharray="4, 4"
                opacity={0.7}
              />
              <Line
                x1={paddingLeft}
                y1={optBottomY}
                x2={chartWidth - paddingRight}
                y2={optBottomY}
                stroke="#16A34A"
                strokeWidth={1.2}
                strokeDasharray="4, 4"
                opacity={0.7}
              />

              {/* Area Fill & Smooth Curve */}
              <Path d={areaD} fill="url(#analyticsGrad)" />
              <Path d={pathD} fill="none" stroke={config.color} strokeWidth={3} strokeLinecap="round" />

              {/* Data Points + Labels */}
              {points.map((pt, idx) => {
                const isSelected = idx === activePointIdx;
                const outOfRange = isOutOfRange(pt.val);
                const dotColor = outOfRange ? '#F59E0B' : isSelected ? '#16A34A' : config.color;

                return (
                  <React.Fragment key={idx}>
                    {/* Vertical Guide on Selected */}
                    {isSelected && (
                      <Line
                        x1={pt.x}
                        y1={pt.y}
                        x2={pt.x}
                        y2={chartHeight - paddingBottom}
                        stroke={dotColor}
                        strokeWidth={1}
                        strokeDasharray="3, 3"
                        opacity={0.5}
                      />
                    )}

                    <Circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 5.5 : 4}
                      fill={dotColor}
                      stroke="#FFFFFF"
                      strokeWidth={2}
                      onPress={() => setHoveredIdx(idx)}
                      {...(Platform.OS === 'web'
                        ? ({
                            onMouseEnter: () => setHoveredIdx(idx),
                            style: { cursor: 'pointer' },
                          } as any)
                        : {})}
                    />

                    {/* X-Axis Timestamp */}
                    <SvgText
                      x={pt.x}
                      y={chartHeight - 8}
                      fontSize="9.5"
                      fontWeight={isSelected ? '700' : '500'}
                      fill={isSelected ? theme.textPrimary : theme.textMuted}
                      textAnchor="middle"
                    >
                      {pt.label}
                    </SvgText>

                    {/* Value Pill Above Point */}
                    {isSelected ? (
                      <>
                        <Rect
                          x={pt.x - 21}
                          y={pt.y - 25}
                          width={42}
                          height={17}
                          rx={8}
                          fill={dotColor}
                        />
                        <SvgText
                          x={pt.x}
                          y={pt.y - 13.5}
                          fontSize="9.5"
                          fontWeight="800"
                          fill="#FFFFFF"
                          textAnchor="middle"
                        >
                          {pt.val}
                          {config.unit}
                        </SvgText>
                      </>
                    ) : (
                      <SvgText
                        x={pt.x}
                        y={pt.y - 9}
                        fontSize="9"
                        fontWeight="700"
                        fill={theme.textPrimary}
                        textAnchor="middle"
                      >
                        {pt.val}
                        {config.unit}
                      </SvgText>
                    )}
                  </React.Fragment>
                );
              })}
            </Svg>
          </View>

          {/* Chart Legend */}
          <View style={styles.legendRow}>
            <View style={styles.legendItem}>
              <View style={[styles.legendLine, { backgroundColor: config.color }]} />
              <Text style={[styles.legendText, { color: theme.textSecondary }]}>
                {config.legendLabel}
              </Text>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendOptBox,
                  { backgroundColor: 'rgba(22, 163, 74, 0.14)', borderColor: '#16A34A' },
                ]}
              />
              <Text style={[styles.legendText, { color: theme.textSecondary }]}>
                {config.optLabel}
              </Text>
            </View>
          </View>
        </Animated.View>
      )}

      {/* Farmer Economic Savings Breakdown */}
      <View
        style={[
          styles.savingsCard,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
            shadowColor: theme.shadowColor,
          },
        ]}
      >
        <View style={styles.savingsHeader}>
          <View
            style={[
              styles.savingsHeaderIcon,
              { backgroundColor: isDark ? 'rgba(22, 163, 74, 0.16)' : '#DCFCE7' },
            ]}
          >
            <Leaf size={17} color="#16A34A" strokeWidth={2.3} />
          </View>
          <Text style={[styles.savingsTitle, { color: theme.textPrimary }]}>
            {t('farmerEconomicSavings', 'Farmer Economic Savings')}
          </Text>
        </View>

        <View style={styles.savingsGrid}>
          {savingsRows.map((row) => (
            <View
              key={row.id}
              style={[
                styles.savingRow,
                {
                  backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
                  borderColor: theme.border,
                },
                isCompact && styles.savingRowCompact,
              ]}
            >
              <View style={styles.savingLeftGroup}>
                <View style={[styles.savingIconBox, { backgroundColor: row.iconBg }]}>
                  {row.icon}
                </View>
                <View style={styles.savingRowText}>
                  <Text style={[styles.savingRowTitle, { color: theme.textPrimary }]}>
                    {row.title}
                  </Text>
                  <Text style={[styles.savingRowSub, { color: theme.textMuted }]}>
                    {row.sub}
                  </Text>
                </View>
              </View>

              <View style={[styles.savingRightGroup, isCompact && styles.savingRightCompact]}>
                <MiniSparkline
                  values={row.sparkValues}
                  color={row.color}
                  gradId={row.gradId}
                  width={isCompact ? 110 : 155}
                  height={32}
                />
                <View style={[styles.savingBadge, { backgroundColor: row.badgeBg }]}>
                  <TrendingUp size={13} color={row.color} strokeWidth={2.4} />
                  <Text style={[styles.savingRowVal, { color: row.color }]}>{row.amount}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Estimated Monthly Net Profit Boost Banner */}
        <LinearGradient
          colors={isDark ? ['#064E3B', '#065F46'] : ['#DCFCE7', '#ECFDF5']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.totalSavingsBox,
            { borderColor: isDark ? 'rgba(34, 197, 94, 0.35)' : '#86EFAC' },
            isCompact && styles.totalSavingsBoxCompact,
          ]}
        >
          <View style={styles.totalLeft}>
            <View
              style={[
                styles.totalIconBox,
                { backgroundColor: isDark ? 'rgba(255,255,255,0.12)' : '#FFFFFF' },
              ]}
            >
              <Sprout size={20} color="#16A34A" strokeWidth={2.3} />
            </View>
            <Text style={[styles.totalSavingsLabel, { color: isDark ? '#DCFCE7' : '#172033' }]}>
              {t('monthlyProfitBoost', 'Estimated Monthly Net Profit Boost')}
            </Text>
          </View>

          <View style={[styles.totalDivider, { backgroundColor: isDark ? 'rgba(255,255,255,0.2)' : '#86EFAC' }]} />

          <Text style={[styles.totalSavingsValue, { color: isDark ? '#4ADE80' : '#15803D' }]}>
            ₹32,450 / {t('daysRemaining', 'Month')}
          </Text>
        </LinearGradient>
      </View>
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
  tabsScroll: {
    marginBottom: 14,
  },
  tabsContent: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 2,
  },
  tabChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  tabChipActiveShadow: {
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.22,
    shadowRadius: 6,
    elevation: 2,
  },
  tabText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  chartCard: {
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 10,
    elevation: 1,
    marginBottom: 14,
  },
  chartTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  chartTopRowCompact: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  chartTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  chartIconBox: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chartTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  chartSub: {
    fontSize: 11.5,
    fontWeight: '500',
    marginTop: 1,
  },
  summaryGrid: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  summaryGridCompact: {
    width: '100%',
    justifyContent: 'space-between',
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    minWidth: 104,
  },
  summaryCardCompact: {
    width: '48%',
  },
  summaryValue: {
    fontSize: 13.5,
    fontWeight: '800',
  },
  summaryLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
  tooltipBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
  tooltipText: {
    fontSize: 11.5,
    fontWeight: '500',
  },
  tooltipStatusPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  svgWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    marginTop: 6,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendLine: {
    width: 14,
    height: 3,
    borderRadius: 2,
  },
  legendOptBox: {
    width: 16,
    height: 10,
    borderRadius: 3,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  legendText: {
    fontSize: 11,
    fontWeight: '600',
  },
  savingsCard: {
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 10,
    elevation: 1,
  },
  savingsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 14,
  },
  savingsHeaderIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  savingsTitle: {
    fontSize: 15.5,
    fontWeight: '800',
  },
  savingsGrid: {
    gap: 10,
    marginBottom: 14,
  },
  savingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    gap: 12,
  },
  savingRowCompact: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 10,
  },
  savingLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    minWidth: 0,
  },
  savingIconBox: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  savingRowText: {
    flex: 1,
    minWidth: 0,
  },
  savingRowTitle: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  savingRowSub: {
    fontSize: 11,
    marginTop: 2,
  },
  savingRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  savingRightCompact: {
    justifyContent: 'space-between',
  },
  savingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  savingRowVal: {
    fontSize: 13.5,
    fontWeight: '800',
  },
  totalSavingsBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 14,
    flexWrap: 'wrap',
  },
  totalSavingsBoxCompact: {
    flexDirection: 'column',
    gap: 8,
  },
  totalLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  totalIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalSavingsLabel: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  totalDivider: {
    width: 1,
    height: 24,
  },
  totalSavingsValue: {
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.3,
  },
});
