import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, {
  Defs,
  LinearGradient as SvgGradient,
  Stop,
  Rect,
  Path,
  Circle,
  G,
  Polygon,
  Line,
  Text as SvgText,
} from 'react-native-svg';

interface OjasColdStorageIllustrationProps {
  compact?: boolean;
}

export default function OjasColdStorageIllustration({ compact = false }: OjasColdStorageIllustrationProps) {
  return (
    <View style={[styles.container, compact && styles.containerCompact]}>
      <Svg
        viewBox="0 0 440 190"
        width="100%"
        height={compact ? 128 : 172}
        preserveAspectRatio="xMidYMid meet"
      >
        <Defs>
          <SvgGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.22" />
            <Stop offset="65%" stopColor="#38BDF8" stopOpacity="0.12" />
            <Stop offset="100%" stopColor="#064E3B" stopOpacity="0.05" />
          </SvgGradient>
          <SvgGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#047857" />
            <Stop offset="100%" stopColor="#064E3B" />
          </SvgGradient>
          <SvgGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#16A34A" />
            <Stop offset="100%" stopColor="#065F46" />
          </SvgGradient>
          <SvgGradient id="fieldGrad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0%" stopColor="#22C55E" />
            <Stop offset="50%" stopColor="#16A34A" />
            <Stop offset="100%" stopColor="#15803D" />
          </SvgGradient>
          <SvgGradient id="solarGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#1D4ED8" />
            <Stop offset="100%" stopColor="#0284C7" />
          </SvgGradient>
          <SvgGradient id="chamberGlow" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
            <Stop offset="100%" stopColor="#0284C7" stopOpacity="0.55" />
          </SvgGradient>
        </Defs>

        {/* Rounded Scene Backdrop */}
        <Rect x="2" y="2" width="436" height="186" rx="16" fill="url(#skyGrad)" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />

        {/* Warm Sun with Subtle Halo */}
        <Circle cx="378" cy="36" r="24" fill="#FDE047" opacity="0.16" />
        <Circle cx="378" cy="36" r="14" fill="#FACC15" opacity="0.92" />

        {/* Distant NER Rolling Hills */}
        <Path
          d="M2,135 Q70,78 155,112 T310,96 T438,118 L438,188 L2,188 Z"
          fill="url(#hillBack)"
          opacity="0.85"
        />
        <Path
          d="M2,148 Q95,108 190,136 T365,122 L438,134 L438,188 L2,188 Z"
          fill="url(#hillFront)"
          opacity="0.95"
        />

        {/* Green Agricultural Terrace Lines */}
        <Path d="M2,162 Q130,148 260,164 T438,158 L438,188 L2,188 Z" fill="url(#fieldGrad)" />
        <Path d="M12,175 Q140,166 280,178 T434,172" stroke="#84CC16" strokeWidth="1.5" fill="none" opacity="0.55" />

        {/* Wind Turbine (Right Background) */}
        <G transform="translate(345, 58)">
          {/* Mast */}
          <Rect x="-2.2" y="18" width="4.4" height="66" rx="2" fill="#E2E8F0" />
          <Rect x="-5" y="81" width="10" height="4" rx="1.5" fill="#94A3B8" />
          {/* Hub & Blades */}
          <G transform="translate(0, 18)">
            <Path d="M0,0 L-4,-28 L0,-31 L3,-28 Z" fill="#F8FAFC" />
            <Path d="M0,0 L25,13 L26,17 L21,17 Z" fill="#F1F5F9" />
            <Path d="M0,0 L-22,16 L-26,14 L-23,10 Z" fill="#E2E8F0" />
            <Circle cx="0" cy="0" r="3.8" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.2" />
          </G>
        </G>

        {/* Lush Trees */}
        <G transform="translate(30, 114)">
          <Rect x="7" y="20" width="4" height="16" fill="#78350F" />
          <Circle cx="9" cy="14" r="12" fill="#15803D" />
          <Circle cx="15" cy="17" r="9" fill="#22C55E" />
        </G>
        <G transform="translate(394, 118)">
          <Rect x="6" y="18" width="4" height="14" fill="#78350F" />
          <Circle cx="8" cy="12" r="11" fill="#16A34A" />
          <Circle cx="3" cy="15" r="8" fill="#4ADE80" opacity="0.85" />
        </G>

        {/* Smart Mini Cold Storage Building */}
        <G transform="translate(82, 48)">
          {/* Building Shadow */}
          <Rect x="6" y="114" width="212" height="10" rx="5" fill="#064E3B" opacity="0.45" />

          {/* Main Left Wall (White Insulated Panel) */}
          <Polygon points="12,48 112,34 112,116 12,116" fill="#F8FAFC" />
          {/* Side Wall (Front-Right Chamber) */}
          <Polygon points="112,34 212,48 212,116 112,116" fill="#E2E8F0" />

          {/* Slanted Roof */}
          <Polygon points="4,49 112,24 220,49 212,53 112,34 12,53" fill="#0F172A" />

          {/* Rooftop Solar Panels Array */}
          <G transform="translate(36, 16)">
            <Polygon points="8,24 76,6 154,24 86,32" fill="url(#solarGrad)" stroke="#BAE6FD" strokeWidth="1.2" />
            {/* Solar Grid Lines */}
            <Line x1="30" y1="19" x2="106" y2="29" stroke="#38BDF8" strokeWidth="0.9" opacity="0.75" />
            <Line x1="53" y1="13" x2="128" y2="26" stroke="#38BDF8" strokeWidth="0.9" opacity="0.75" />
            <Line x1="42" y1="28" x2="115" y2="15" stroke="#7DD3FC" strokeWidth="0.9" opacity="0.7" />
          </G>

          {/* OJAS Branding & Snowflake Emblem on Left Wall */}
          <Circle cx="58" cy="64" r="9" fill="#DBEAFE" />
          <Path d="M58,58 L58,70 M52,64 L64,64 M54,60 L62,68 M62,60 L54,68" stroke="#1D4ED8" strokeWidth="1.4" strokeLinecap="round" />
          <SvgText
            x="58"
            y="84"
            fill="#064E3B"
            fontSize="11"
            fontWeight="800"
            textAnchor="middle"
          >
            OJAS
          </SvgText>
          <SvgText
            x="58"
            y="95"
            fill="#64748B"
            fontSize="6.2"
            fontWeight="600"
            textAnchor="middle"
          >
            SMART COLD STORAGE
          </SvgText>

          {/* Open Cold Chamber Bay (Glowing Frost Blue) */}
          <Rect x="122" y="56" width="76" height="60" rx="4" fill="#0F172A" />
          <Rect x="126" y="60" width="68" height="54" rx="3" fill="url(#chamberGlow)" />

          {/* Stacked Vegetable Crates Inside Chamber */}
          <Rect x="134" y="96" width="22" height="14" rx="2" fill="#16A34A" stroke="#86EFAC" strokeWidth="0.8" />
          <Rect x="134" y="80" width="22" height="14" rx="2" fill="#22C55E" stroke="#86EFAC" strokeWidth="0.8" />
          <Rect x="160" y="96" width="22" height="14" rx="2" fill="#15803D" stroke="#86EFAC" strokeWidth="0.8" />
          <Rect x="160" y="80" width="22" height="14" rx="2" fill="#16A34A" stroke="#86EFAC" strokeWidth="0.8" />

          {/* Digital IoT Sensor Badge on Wall */}
          <Rect x="101" y="68" width="14" height="18" rx="3" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" />
          <Circle cx="108" cy="74" r="2.2" fill="#4ADE80" />
          <Rect x="104" y="79" width="8" height="2" rx="1" fill="#38BDF8" />
        </G>

        {/* Foreground Fresh Vegetable Crates */}
        {/* Crate 1: Leafy Greens */}
        <G transform="translate(52, 146)">
          <Circle cx="10" cy="4" r="6" fill="#4ADE80" />
          <Circle cx="18" cy="3" r="6.5" fill="#22C55E" />
          <Circle cx="26" cy="5" r="5.5" fill="#84CC16" />
          <Rect x="2" y="7" width="32" height="18" rx="3" fill="#16A34A" stroke="#BBF7D0" strokeWidth="1" />
          <Line x1="6" y1="13" x2="30" y2="13" stroke="#14532D" strokeWidth="1.5" />
        </G>

        {/* Crate 2: Tomatoes & Carrots */}
        <G transform="translate(94, 148)">
          <Circle cx="9" cy="4" r="5" fill="#EF4444" />
          <Circle cx="17" cy="3" r="5.2" fill="#F97316" />
          <Circle cx="25" cy="5" r="4.8" fill="#EF4444" />
          <Rect x="1" y="7" width="32" height="17" rx="3" fill="#15803D" stroke="#BBF7D0" strokeWidth="1" />
          <Line x1="5" y1="13" x2="29" y2="13" stroke="#052E16" strokeWidth="1.5" />
        </G>

        {/* Crate 3: Purple Brinjals / Fresh Produce */}
        <G transform="translate(136, 150)">
          <Circle cx="9" cy="4" r="4.8" fill="#A855F7" />
          <Circle cx="18" cy="3" r="5" fill="#9333EA" />
          <Circle cx="26" cy="5" r="4.6" fill="#C084FC" />
          <Rect x="2" y="7" width="30" height="16" rx="3" fill="#0284C7" stroke="#BAE6FD" strokeWidth="1" />
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
  },
  containerCompact: {
    marginVertical: 2,
  },
});
