import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  Platform,
  Image,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
  AccessibilityInfo,
} from 'react-native';
import {
  Sun,
  Wind,
  BatteryCharging,
  Snowflake,
  Package,
  Bot,
  Zap,
  Leaf,
  Sprout,
  Sparkles,
  ArrowRight,
  Radio,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, {
  Defs,
  LinearGradient as SvgGrad,
  Stop,
  Path,
  Circle,
  Rect,
  Polygon,
  Line,
  G,
  Text as SvgText,
} from 'react-native-svg';
import { useTheme } from '../theme/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';

interface SplashScreenProps {
  onFinish: () => void;
}

const ECOSYSTEM_NODES = [
  { id: 'solar', label: 'Solar PV', sub: '2.4 kW', color: '#F59E0B', tint: '#FEF3C7', darkTint: 'rgba(245, 158, 11, 0.16)' },
  { id: 'wind', label: 'Wind VAWT', sub: '1.6 kW', color: '#0284C7', tint: '#E0F2FE', darkTint: 'rgba(2, 132, 199, 0.16)' },
  { id: 'battery', label: 'LiFePO4', sub: '84% SOC', color: '#16A34A', tint: '#DCFCE7', darkTint: 'rgba(22, 163, 74, 0.16)' },
  { id: 'cooling', label: 'Inverter', sub: '4.8°C', color: '#0EA5E9', tint: '#E0F2FE', darkTint: 'rgba(14, 165, 233, 0.16)' },
  { id: 'storage', label: 'Produce', sub: '342 kg', color: '#EC4899', tint: '#FCE7F3', darkTint: 'rgba(236, 72, 153, 0.16)' },
  { id: 'ai', label: 'Gemini AI', sub: '12 Lang', color: '#8B5CF6', tint: '#F3E8FF', darkTint: 'rgba(139, 92, 246, 0.16)' },
];

const LOADING_MILESTONES = [
  { progress: 15, text: 'Initializing IoT Chamber Mesh & Sensor Hub...' },
  { progress: 38, text: 'Calibrating Micro-Climate Core (4.8°C • 82.5% RH)...' },
  { progress: 65, text: 'Connecting Solar PV & Wind Clean Energy (+2.6 kW)...' },
  { progress: 88, text: 'Powering Gemini 2.5 AI Agronomist (12 Languages)...' },
  { progress: 100, text: 'Cold Storage Systems Optimal • Welcome Kisan!' },
];

function renderNodeIcon(id: string, color: string) {
  switch (id) {
    case 'solar':
      return <Sun size={20} color={color} strokeWidth={2.2} />;
    case 'wind':
      return <Wind size={20} color={color} strokeWidth={2.2} />;
    case 'battery':
      return <BatteryCharging size={20} color={color} strokeWidth={2.2} />;
    case 'cooling':
      return <Snowflake size={20} color={color} strokeWidth={2.2} />;
    case 'storage':
      return <Package size={20} color={color} strokeWidth={2.2} />;
    default:
      return <Bot size={20} color={color} strokeWidth={2.2} />;
  }
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  const { width, height } = useWindowDimensions();
  const isDesktop = width >= 820;
  const isTablet = width >= 540 && width < 820;
  const isCompact = width < 540;

  const { themeMode } = useTheme();
  const isDark = themeMode === 'DARK';
  const { t } = useLanguage();

  const [reduceMotion, setReduceMotion] = useState(false);

  // Entrance & Exit Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const exitFadeAnim = useRef(new Animated.Value(1)).current;
  const logoScaleAnim = useRef(new Animated.Value(0.86)).current;
  const logoFloatAnim = useRef(new Animated.Value(0)).current;
  const welcomeFadeAnim = useRef(new Animated.Value(0)).current;
  const welcomeSlideAnim = useRef(new Animated.Value(16)).current;
  const nodesFadeAnim = useRef(new Animated.Value(0)).current;
  const nodesSlideAnim = useRef(new Animated.Value(16)).current;
  const progressBarAnim = useRef(new Animated.Value(0)).current;
  const particleFloat1 = useRef(new Animated.Value(0)).current;
  const particleFloat2 = useRef(new Animated.Value(0)).current;

  const [loadingText, setLoadingText] = useState(LOADING_MILESTONES[0].text);
  const [activeNodeIdx, setActiveNodeIdx] = useState(0);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => setReduceMotion(enabled))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      fadeAnim.setValue(1);
      logoScaleAnim.setValue(1);
      welcomeFadeAnim.setValue(1);
      welcomeSlideAnim.setValue(0);
      nodesFadeAnim.setValue(1);
      nodesSlideAnim.setValue(0);
      progressBarAnim.setValue(1);
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.spring(logoScaleAnim, {
          toValue: 1,
          friction: 7,
          tension: 45,
          useNativeDriver: true,
        }),
      ]).start();

      Animated.loop(
        Animated.sequence([
          Animated.timing(logoFloatAnim, {
            toValue: -6,
            duration: 2200,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(logoFloatAnim, {
            toValue: 6,
            duration: 2200,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ])
      ).start();

      Animated.loop(
        Animated.sequence([
          Animated.timing(particleFloat1, {
            toValue: -12,
            duration: 2400,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(particleFloat1, {
            toValue: 10,
            duration: 2400,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ])
      ).start();

      Animated.loop(
        Animated.sequence([
          Animated.timing(particleFloat2, {
            toValue: 10,
            duration: 2600,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(particleFloat2, {
            toValue: -10,
            duration: 2600,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ])
      ).start();

      setTimeout(() => {
        Animated.parallel([
          Animated.timing(welcomeFadeAnim, {
            toValue: 1,
            duration: 420,
            useNativeDriver: true,
          }),
          Animated.timing(welcomeSlideAnim, {
            toValue: 0,
            duration: 420,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
        ]).start();
      }, 150);

      setTimeout(() => {
        Animated.parallel([
          Animated.timing(nodesFadeAnim, {
            toValue: 1,
            duration: 420,
            useNativeDriver: true,
          }),
          Animated.timing(nodesSlideAnim, {
            toValue: 0,
            duration: 420,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
        ]).start();
      }, 350);

      Animated.timing(progressBarAnim, {
        toValue: 1,
        duration: 2200,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: false,
      }).start();
    }

    const t1 = setTimeout(() => {
      setLoadingText(LOADING_MILESTONES[1].text);
      setActiveNodeIdx(1);
    }, 450);
    const t2 = setTimeout(() => {
      setLoadingText(LOADING_MILESTONES[2].text);
      setActiveNodeIdx(2);
    }, 900);
    const t3 = setTimeout(() => {
      setLoadingText(LOADING_MILESTONES[3].text);
      setActiveNodeIdx(4);
    }, 1400);
    const t4 = setTimeout(() => {
      setLoadingText(LOADING_MILESTONES[4].text);
      setActiveNodeIdx(5);
    }, 1900);

    const finishTimer = setTimeout(() => {
      handleExit();
    }, 2350);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(finishTimer);
    };
  }, [onFinish, reduceMotion]);

  const handleExit = () => {
    if (reduceMotion) {
      onFinish();
      return;
    }
    Animated.timing(exitFadeAnim, {
      toValue: 0,
      duration: 320,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      onFinish();
    });
  };

  const progressWidth = progressBarAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const telemetryCardWidth = isDesktop
    ? Math.min(width - 48, 860)
    : isTablet
    ? Math.min(width - 32, 660)
    : Math.min(width - 28, 440);

  return (
    <Animated.View
      style={[
        styles.root,
        {
          backgroundColor: isDark ? '#090E17' : '#FFFFFF',
          opacity: exitFadeAnim,
        },
      ]}
    >
      {/* Subtle Top Sky & Green Gradient Wash */}
      <LinearGradient
        colors={
          isDark
            ? ['#090E17', '#0F172A', '#064E3B']
            : ['#F0F9FF', '#FFFFFF', '#F0FDF4']
        }
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Top Corner Soft Curved Decorative Waves */}
      <View style={styles.topDecor} pointerEvents="none">
        <Svg viewBox="0 0 1440 220" width="100%" height="100%" preserveAspectRatio="none">
          <Path
            d="M0,0 L420,0 C310,95 160,120 0,85 Z"
            fill={isDark ? 'rgba(22, 163, 74, 0.12)' : 'rgba(220, 252, 231, 0.7)'}
          />
          <Path
            d="M1440,0 L1000,0 C1120,105 1280,130 1440,90 Z"
            fill={isDark ? 'rgba(2, 132, 199, 0.12)' : 'rgba(224, 242, 254, 0.75)'}
          />
        </Svg>
      </View>

      {/* Subtle Floating Side Motifs (Desktop / Tablet) */}
      {!isCompact && (
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <Animated.View
            style={[
              styles.motifBadge,
              {
                top: 44,
                left: 36,
                backgroundColor: isDark ? 'rgba(245, 158, 11, 0.14)' : '#FEF3C7',
                transform: [{ translateY: particleFloat1 }],
              },
            ]}
          >
            <Sun size={20} color="#F59E0B" strokeWidth={2.2} />
          </Animated.View>

          <Animated.View
            style={[
              styles.motifBadge,
              {
                top: 56,
                right: 36,
                backgroundColor: isDark ? 'rgba(2, 132, 199, 0.14)' : '#E0F2FE',
                transform: [{ translateY: particleFloat2 }],
              },
            ]}
          >
            <Snowflake size={20} color="#0284C7" strokeWidth={2.2} />
          </Animated.View>

          <Animated.View
            style={[
              styles.motifBadge,
              {
                top: height * 0.4,
                left: 32,
                backgroundColor: isDark ? 'rgba(245, 158, 11, 0.12)' : '#FFF7ED',
                transform: [{ translateY: particleFloat2 }],
              },
            ]}
          >
            <Zap size={18} color="#F59E0B" strokeWidth={2.2} />
          </Animated.View>

          <Animated.View
            style={[
              styles.motifBadge,
              {
                top: height * 0.34,
                right: 32,
                backgroundColor: isDark ? 'rgba(14, 165, 233, 0.14)' : '#E0F2FE',
                transform: [{ translateY: particleFloat1 }],
              },
            ]}
          >
            <Wind size={19} color="#0284C7" strokeWidth={2.2} />
          </Animated.View>
        </View>
      )}

      {/* Bottom Agricultural Landscape + Cold Storage Facility SVG */}
      <View style={[styles.bottomLandscape, { height: isCompact ? 110 : 155 }]} pointerEvents="none">
        <Svg viewBox="0 0 1440 190" width="100%" height="100%" preserveAspectRatio="xMidYMax slice">
          <Defs>
            <SvgGrad id="fieldGrad1" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0%" stopColor="#86EFAC" stopOpacity={isDark ? '0.28' : '0.65'} />
              <Stop offset="50%" stopColor="#BBF7D0" stopOpacity={isDark ? '0.2' : '0.55'} />
              <Stop offset="100%" stopColor="#86EFAC" stopOpacity={isDark ? '0.28' : '0.65'} />
            </SvgGrad>
            <SvgGrad id="fieldGrad2" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0%" stopColor="#16A34A" stopOpacity={isDark ? '0.4' : '0.85'} />
              <Stop offset="50%" stopColor="#22C55E" stopOpacity={isDark ? '0.32' : '0.75'} />
              <Stop offset="100%" stopColor="#15803D" stopOpacity={isDark ? '0.42' : '0.9'} />
            </SvgGrad>
          </Defs>

          {/* Distant Rolling Hills */}
          <Path
            d="M0,130 Q300,55 680,115 T1440,85 L1440,190 L0,190 Z"
            fill="url(#fieldGrad1)"
          />
          {/* Foreground Green Fields */}
          <Path
            d="M0,152 Q400,110 860,152 T1440,132 L1440,190 L0,190 Z"
            fill="url(#fieldGrad2)"
          />

          {/* Left Crops / Bushes */}
          <Circle cx="70" cy="158" r="22" fill="#15803D" opacity={isDark ? 0.5 : 0.9} />
          <Circle cx="115" cy="166" r="17" fill="#22C55E" opacity={isDark ? 0.5 : 0.9} />
          <Circle cx="160" cy="172" r="14" fill="#84CC16" opacity={isDark ? 0.5 : 0.85} />

          {/* Right Side Wind Turbine + OJAS Cold Storage Unit */}
          <G transform="translate(1110, 18)">
            {/* Wind Turbine */}
            <G transform="translate(245, 0)">
              <Rect x="-2.5" y="34" width="5" height="96" fill={isDark ? '#64748B' : '#CBD5E1'} />
              <G transform="translate(0, 34)">
                <Path d="M0,0 L-4,-34 L0,-38 L3,-34 Z" fill={isDark ? '#CBD5E1' : '#F8FAFC'} />
                <Path d="M0,0 L30,16 L32,20 L26,20 Z" fill={isDark ? '#94A3B8' : '#E2E8F0'} />
                <Path d="M0,0 L-27,18 L-31,15 L-28,11 Z" fill={isDark ? '#94A3B8' : '#E2E8F0'} />
                <Circle cx="0" cy="0" r="4" fill="#0284C7" />
              </G>
            </G>

            {/* Cold Storage Building */}
            <Rect x="20" y="68" width="185" height="84" rx="5" fill={isDark ? '#1E293B' : '#F8FAFC'} stroke="#CBD5E1" strokeWidth="1.5" />
            <Polygon points="12,70 112,48 214,70" fill="#0F172A" />

            {/* Rooftop Solar Panels */}
            <Polygon points="44,54 112,34 186,54 118,64" fill="#0284C7" stroke="#BAE6FD" strokeWidth="1.2" />
            <Line x1="78" y1="45" x2="152" y2="59" stroke="#38BDF8" strokeWidth="1" />

            {/* OJAS Branding */}
            <SvgText x="112" y="92" fill="#15803D" fontSize="14" fontWeight="800" textAnchor="middle">
              OJAS
            </SvgText>
            <SvgText x="112" y="104" fill="#64748B" fontSize="7.5" fontWeight="700" textAnchor="middle">
              SMART COLD STORAGE
            </SvgText>

            {/* Chamber Door */}
            <Rect x="82" y="112" width="60" height="40" rx="3" fill="#0284C7" />
            <Circle cx="112" cy="132" r="8" fill="#E0F2FE" opacity="0.25" />

            {/* Vegetable Crates */}
            <Rect x="165" y="132" width="32" height="20" rx="3" fill="#16A34A" />
            <Circle cx="174" cy="130" r="5" fill="#EF4444" />
            <Circle cx="184" cy="129" r="5" fill="#22C55E" />
            <Rect x="201" y="135" width="28" height="17" rx="3" fill="#F59E0B" />
          </G>
        </Svg>
      </View>

      {/* Main Centered Content */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.centerWrap, { opacity: fadeAnim }]}>
          {/* 1. Circular OJAS Logo */}
          <Animated.View
            style={[
              styles.logoOuter,
              {
                width: isCompact ? 96 : 124,
                height: isCompact ? 96 : 124,
                borderRadius: isCompact ? 48 : 62,
                backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                borderColor: isDark ? '#22C55E' : '#BBF7D0',
                transform: [{ scale: logoScaleAnim }, { translateY: logoFloatAnim }],
              },
            ]}
          >
            <Image
              source={require('../../assets/logo.png')}
              style={{
                width: isCompact ? 76 : 98,
                height: isCompact ? 76 : 98,
                borderRadius: isCompact ? 38 : 49,
              }}
              resizeMode="contain"
            />
          </Animated.View>

          {/* 2. Hybrid Badge + Welcome to OJAS + Taglines */}
          <Animated.View
            style={[
              styles.brandingBlock,
              {
                opacity: welcomeFadeAnim,
                transform: [{ translateY: welcomeSlideAnim }],
              },
            ]}
          >
            <LinearGradient
              colors={['#16A34A', '#0D9488']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.hybridPill}
            >
              <Zap size={12} color="#FDE047" fill="#FDE047" />
              <Text style={styles.hybridPillText}>HYBRID SOLAR & WIND COLD CHAIN</Text>
              <Snowflake size={12} color="#BAE6FD" />
            </LinearGradient>

            <View style={styles.headingRow}>
              <Leaf size={18} color="#16A34A" strokeWidth={2.3} />
              <Text
                style={[
                  styles.welcomeHeading,
                  isCompact && styles.welcomeHeadingCompact,
                  { color: isDark ? '#F8FAFC' : '#172033' },
                ]}
              >
                {t('welcomeToOjas', 'Welcome to')}{' '}
                <Text style={styles.welcomeOjasHighlight}>OJAS</Text>
              </Text>
              <Sprout size={18} color="#16A34A" strokeWidth={2.3} />
            </View>

            <View
              style={[
                styles.taglinePill,
                {
                  backgroundColor: isDark ? 'rgba(22, 163, 74, 0.16)' : '#DCFCE7',
                  borderColor: isDark ? 'rgba(34, 197, 94, 0.3)' : '#BBF7D0',
                },
              ]}
            >
              <Text style={[styles.taglinePrimary, { color: isDark ? '#86EFAC' : '#15803D' }]}>
                {t('splashTagline1', 'CLEAN ENERGY • COOLER HARVESTS • BRIGHTER TOMORROWS')}
              </Text>
            </View>

            <Text style={[styles.taglineSecondary, { color: isDark ? '#94A3B8' : '#64748B' }]}>
              {t('splashTagline2', 'FOR A FRESHER INDIA • 100% SOLAR & WIND POWERED')}
            </Text>
          </Animated.View>

          {/* 3. Live Chamber IoT Telemetry Card */}
          <Animated.View
            style={[
              styles.telemetryCard,
              {
                width: telemetryCardWidth,
                backgroundColor: isDark ? '#131E33' : '#FFFFFF',
                borderColor: isDark ? '#334155' : '#BBF7D0',
                opacity: nodesFadeAnim,
                transform: [{ translateY: nodesSlideAnim }],
              },
            ]}
          >
            {/* Card Header */}
            <View style={styles.telemetryHeader}>
              <View style={styles.telemetryTitleRow}>
                <View style={styles.liveDot} />
                <Text style={[styles.telemetryTitle, { color: isDark ? '#F8FAFC' : '#172033' }]}>
                  LIVE CHAMBER IoT TELEMETRY
                </Text>
                <Radio size={14} color="#16A34A" strokeWidth={2.2} />
              </View>

              <View
                style={[
                  styles.onlineBadge,
                  {
                    backgroundColor: isDark ? 'rgba(22, 163, 74, 0.18)' : '#DCFCE7',
                    borderColor: isDark ? 'rgba(34, 197, 94, 0.3)' : '#BBF7D0',
                  },
                ]}
              >
                <Text style={[styles.onlineBadgeText, { color: isDark ? '#4ADE80' : '#15803D' }]}>
                  ONLINE • SC-001
                </Text>
              </View>
            </View>

            {/* 6 Telemetry Items */}
            <View style={[styles.nodesGrid, isDesktop && styles.nodesGridDesktop]}>
              {ECOSYSTEM_NODES.map((node, idx) => {
                const isActive = idx <= activeNodeIdx;
                return (
                  <View
                    key={node.id}
                    style={[
                      styles.nodeItem,
                      isDesktop
                        ? styles.nodeItemDesktop
                        : isTablet
                        ? styles.nodeItemTablet
                        : styles.nodeItemMobile,
                    ]}
                  >
                    <View
                      style={[
                        styles.nodeIconCircle,
                        {
                          backgroundColor: isDark ? node.darkTint : node.tint,
                          borderColor: isActive ? node.color : 'transparent',
                        },
                      ]}
                    >
                      {renderNodeIcon(node.id, node.color)}
                    </View>
                    <Text
                      style={[styles.nodeLabel, { color: isDark ? '#CBD5E1' : '#475569' }]}
                      numberOfLines={1}
                    >
                      {node.label}
                    </Text>
                    <View
                      style={[
                        styles.nodeValuePill,
                        { backgroundColor: isDark ? node.darkTint : node.tint },
                      ]}
                    >
                      <Text style={[styles.nodeValue, { color: node.color }]} numberOfLines={1}>
                        {node.sub}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </Animated.View>

          {/* 4. Progress Bar + AI Initialization Status */}
          <View style={[styles.loadingBlock, { width: Math.min(telemetryCardWidth, 420) }]}>
            <View style={[styles.progressTrack, { backgroundColor: isDark ? '#1E293B' : '#E2E8F0' }]}>
              <Animated.View style={[styles.progressFillWrap, { width: progressWidth }]}>
                <LinearGradient
                  colors={['#16A34A', '#0EA5E9', '#F59E0B']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.progressFill}
                />
              </Animated.View>
            </View>

            <View style={styles.milestoneRow}>
              <Sparkles size={14} color="#0284C7" strokeWidth={2.3} />
              <Text
                style={[styles.milestoneText, { color: isDark ? '#CBD5E1' : '#475569' }]}
                numberOfLines={1}
              >
                {loadingText}
              </Text>
            </View>
          </View>

          {/* 5. Enter Cold Chamber CTA */}
          <TouchableOpacity
            onPress={handleExit}
            activeOpacity={0.86}
            accessibilityRole="button"
            accessibilityLabel="Enter Cold Chamber"
            style={[styles.ctaWrapper, isCompact && styles.ctaWrapperMobile]}
          >
            <LinearGradient
              colors={['#16A34A', '#15803D']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.ctaGradient}
            >
              <Text style={styles.ctaText}>
                {t('enterChamber', 'Enter Cold Chamber').replace('→', '').trim()}
              </Text>
              <ArrowRight size={18} color="#FFFFFF" strokeWidth={2.5} />
            </LinearGradient>
          </TouchableOpacity>

          {/* 6. Subtle Footer */}
          <Text style={[styles.footerText, { color: isDark ? '#94A3B8' : '#64748B' }]}>
            OJAS AgriTech • Nashik, Maharashtra • 12 Indian Languages
          </Text>
        </Animated.View>
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    width: '100%',
    minHeight: Platform.OS === 'web' ? ('100vh' as any) : undefined,
  },
  topDecor: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 180,
  },
  motifBadge: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  bottomLandscape: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 20,
  },
  centerWrap: {
    width: '100%',
    alignItems: 'center',
    gap: 14,
    zIndex: 2,
  },
  logoOuter: {
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 16,
    elevation: 4,
  },
  brandingBlock: {
    alignItems: 'center',
    gap: 8,
  },
  hybridPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 999,
  },
  hybridPillText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  welcomeHeading: {
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  welcomeHeadingCompact: {
    fontSize: 26,
  },
  welcomeOjasHighlight: {
    color: '#16A34A',
  },
  taglinePill: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  taglinePrimary: {
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  taglineSecondary: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.7,
    textAlign: 'center',
  },
  telemetryCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
    gap: 14,
  },
  telemetryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  telemetryTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#16A34A',
  },
  telemetryTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  onlineBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  onlineBadgeText: {
    fontSize: 11,
    fontWeight: '800',
  },
  nodesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  nodesGridDesktop: {
    flexWrap: 'nowrap',
  },
  nodeItem: {
    alignItems: 'center',
    gap: 6,
  },
  nodeItemDesktop: {
    flex: 1,
  },
  nodeItemTablet: {
    width: '31%',
  },
  nodeItemMobile: {
    width: '30%',
  },
  nodeIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeLabel: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  nodeValuePill: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  nodeValue: {
    fontSize: 11,
    fontWeight: '800',
  },
  loadingBlock: {
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  progressTrack: {
    width: '100%',
    height: 6,
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFillWrap: {
    height: '100%',
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    width: '100%',
    height: '100%',
  },
  milestoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  milestoneText: {
    fontSize: 12,
    fontWeight: '600',
  },
  ctaWrapper: {
    borderRadius: 999,
    overflow: 'hidden',
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
  },
  ctaWrapperMobile: {
    width: '100%',
    maxWidth: 320,
  },
  ctaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 30,
    paddingVertical: 13,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  footerText: {
    fontSize: 11.5,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 2,
  },
});
