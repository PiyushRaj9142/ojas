import React, { useRef } from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Animated, Platform } from 'react-native';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  accentColor: string;
  compact?: boolean;
}

export default function FeatureCard({ icon, title, accentColor, compact = false }: FeatureCardProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      friction: 7,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 7,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[
        styles.wrapper,
        compact && styles.wrapperCompact,
        { transform: [{ scale: scaleAnim }] },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.88}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.card,
          compact && styles.cardCompact,
          Platform.OS === 'web' && ({ transition: 'transform 180ms ease, background-color 180ms ease' } as any),
        ]}
      >
        <View style={[styles.iconBox, { backgroundColor: `${accentColor}22`, borderColor: `${accentColor}44` }]}>
          {icon}
        </View>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '31.5%',
    minWidth: 74,
  },
  wrapperCompact: {
    width: '31%',
    minWidth: 68,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    borderRadius: 12,
    paddingVertical: 9,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minHeight: 74,
  },
  cardCompact: {
    paddingVertical: 7,
    paddingHorizontal: 4,
    minHeight: 64,
  },
  iconBox: {
    width: 30,
    height: 30,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#F8FAFC',
    fontSize: 10.5,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 13,
  },
});
