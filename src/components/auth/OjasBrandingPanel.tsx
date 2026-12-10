import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';
import {
  Sun,
  Wind,
  Leaf,
  Snowflake,
  Wifi,
  BarChart3,
  CalendarClock,
  Sparkles,
  TrendingUp,
} from 'lucide-react-native';
import FeatureCard from './FeatureCard';
import OjasColdStorageIllustration from './OjasColdStorageIllustration';

interface OjasBrandingPanelProps {
  isDesktop: boolean;
  isTablet: boolean;
}

export default function OjasBrandingPanel({ isDesktop, isTablet }: OjasBrandingPanelProps) {
  const isCompact = !isDesktop && !isTablet;

  return (
    <LinearGradient
      colors={['#064E3B', '#065F46', '#0F766E']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.panel,
        isDesktop ? styles.panelDesktop : styles.panelMobile,
      ]}
    >
      {/* Decorative Abstract Leaf Shapes & Soft Lighting */}
      <View style={styles.decorLayer} pointerEvents="none">
        <Svg viewBox="0 0 400 400" width="100%" height="100%" style={styles.decorSvg}>
          <Circle cx="340" cy="40" r="110" fill="#38BDF8" opacity="0.08" />
          <Circle cx="40" cy="360" r="120" fill="#84CC16" opacity="0.08" />
          <Path
            d="M290,-10 C350,35 370,105 320,150 C270,115 260,45 290,-10 Z"
            fill="#4ADE80"
            opacity="0.09"
          />
          <Path
            d="M-20,250 C40,210 110,235 125,305 C70,320 10,295 -20,250 Z"
            fill="#84CC16"
            opacity="0.08"
          />
        </Svg>
      </View>

      <View style={styles.content}>
        {/* Top Brand Pill */}
        <View style={styles.brandBadge}>
          <Leaf size={13} color="#84CC16" strokeWidth={2.5} />
          <Text style={styles.brandBadgeText}>OJAS</Text>
        </View>

        {/* Main Headline */}
        <Text style={[styles.headline, isCompact && styles.headlineCompact]}>
          Solar-Powered{'\n'}
          <Text style={styles.headlineHighlight}>Smart Cold Storage</Text>
        </Text>

        {/* Supporting Bullets */}
        <View style={styles.bulletsRow}>
          <Text style={styles.bulletText}>• Preserve Fresh Vegetables</Text>
          <Text style={styles.bulletText}>• Reduce Post-Harvest Loss</Text>
          <Text style={styles.bulletText}>• Empower NER Farmers</Text>
        </View>

        {/* Six Feature Cards Grid */}
        <View style={styles.featuresGrid}>
          <FeatureCard
            icon={<Sun size={16} color="#FACC15" strokeWidth={2.2} />}
            title="Solar Energy"
            accentColor="#FACC15"
            compact={isCompact}
          />
          <FeatureCard
            icon={<Wind size={16} color="#38BDF8" strokeWidth={2.2} />}
            title="Wind Energy"
            accentColor="#38BDF8"
            compact={isCompact}
          />
          <FeatureCard
            icon={<Leaf size={16} color="#84CC16" strokeWidth={2.2} />}
            title="Biomass Energy"
            accentColor="#84CC16"
            compact={isCompact}
          />
          <FeatureCard
            icon={<Snowflake size={16} color="#7DD3FC" strokeWidth={2.2} />}
            title="Smart Cold Storage"
            accentColor="#38BDF8"
            compact={isCompact}
          />
          <FeatureCard
            icon={<Wifi size={16} color="#C084FC" strokeWidth={2.2} />}
            title="RFID Crate Tracking"
            accentColor="#C084FC"
            compact={isCompact}
          />
          <FeatureCard
            icon={<BarChart3 size={16} color="#4ADE80" strokeWidth={2.2} />}
            title="IoT Monitoring"
            accentColor="#4ADE80"
            compact={isCompact}
          />
        </View>

        {/* Vector Cold Storage Illustration */}
        <OjasColdStorageIllustration compact={isCompact} />

        {/* Bottom Benefits Bar */}
        <View style={styles.benefitsBar}>
          <View style={styles.benefitItem}>
            <View style={styles.benefitIconBox}>
              <CalendarClock size={15} color="#84CC16" strokeWidth={2.2} />
            </View>
            <Text style={styles.benefitText}>Extended{'\n'}Shelf Life</Text>
          </View>

          <View style={styles.benefitDivider} />

          <View style={styles.benefitItem}>
            <View style={styles.benefitIconBox}>
              <Sparkles size={15} color="#4ADE80" strokeWidth={2.2} />
            </View>
            <Text style={styles.benefitText}>Maintained{'\n'}Freshness</Text>
          </View>

          <View style={styles.benefitDivider} />

          <View style={styles.benefitItem}>
            <View style={styles.benefitIconBox}>
              <TrendingUp size={15} color="#38BDF8" strokeWidth={2.2} />
            </View>
            <Text style={styles.benefitText}>Better{'\n'}Market Value</Text>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: 'relative',
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  panelDesktop: {
    width: '48%',
    paddingVertical: 24,
    paddingHorizontal: 24,
  },
  panelMobile: {
    width: '100%',
    paddingVertical: 20,
    paddingHorizontal: 18,
  },
  decorLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  decorSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  content: {
    position: 'relative',
    zIndex: 2,
    gap: 10,
  },
  brandBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.24)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  brandBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  headline: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '800',
    lineHeight: 33,
    letterSpacing: -0.4,
    marginTop: 2,
  },
  headlineCompact: {
    fontSize: 22,
    lineHeight: 28,
  },
  headlineHighlight: {
    color: '#BEF264',
    fontStyle: 'italic',
  },
  bulletsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    rowGap: 4,
  },
  bulletText: {
    color: '#DCFCE7',
    fontSize: 12,
    fontWeight: '500',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 4,
  },
  benefitsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(6, 78, 59, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(132, 204, 22, 0.35)',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 2,
  },
  benefitItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  benefitIconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitText: {
    color: '#F8FAFC',
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 14,
  },
  benefitDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
});
