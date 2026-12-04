import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { COLORS } from '../theme';

export default function SplashScreen({ onFinish }) {
  const logoScale = useRef(new Animated.Value(0.72)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const barWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 5,
        tension: 45,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 650,
        useNativeDriver: true,
      }),
      Animated.timing(barWidth, {
        toValue: 1,
        duration: 2100,
        useNativeDriver: false,
      }),
    ]).start();

    const timer = setTimeout(() => {
      onFinish();
    }, 2300);

    return () => clearTimeout(timer);
  }, [onFinish, logoScale, fadeAnim, barWidth]);

  const progressInterpolate = barWidth.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={onFinish}
      style={styles.container}
    >
      {/* Subtle Luxury Gold Ambient Glow */}
      <View style={styles.glowCircle} />

      <Animated.View
        style={[
          styles.centerBlock,
          { opacity: fadeAnim, transform: [{ scale: logoScale }] },
        ]}
      >
        <View style={styles.logoRing}>
          <Image
            source={require('../../assets/pet360-logo.webp')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>30-MIN LUXURY PET CARE</Text>
        </View>

        <Text style={styles.brandTitle}>
          Pet<Text style={styles.brandGold}>360</Text>
        </Text>
        <Text style={styles.tagline}>
          Fresh Food Fast · Pet Events · Smart Finance
        </Text>
      </Animated.View>

      <View style={styles.footerLoader}>
        <View style={styles.loaderTrack}>
          <Animated.View
            style={[styles.loaderFill, { width: progressInterpolate }]}
          />
        </View>
        <Text style={styles.loaderCaption}>
          Preparing Tier-1 Cold-Chain Kitchens...
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 76,
    paddingHorizontal: 28,
  },
  glowCircle: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: COLORS.goldSoft,
    top: '24%',
  },
  centerBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoRing: {
    width: 118,
    height: 118,
    borderRadius: 34,
    backgroundColor: COLORS.obsidian,
    borderWidth: 2,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 12,
    marginBottom: 22,
  },
  logoImage: {
    width: 84,
    height: 84,
    borderRadius: 22,
  },
  badge: {
    backgroundColor: COLORS.goldSoft,
    borderColor: COLORS.goldBorder,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 14,
  },
  badgeText: {
    color: COLORS.goldBright,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.6,
  },
  brandTitle: {
    fontSize: 44,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: -1,
  },
  brandGold: {
    color: COLORS.gold,
  },
  tagline: {
    marginTop: 8,
    fontSize: 14,
    color: COLORS.ivoryMuted,
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  footerLoader: {
    width: '100%',
    alignItems: 'center',
  },
  loaderTrack: {
    width: '72%',
    height: 4,
    backgroundColor: COLORS.charcoal,
    borderRadius: 4,
    overflow: 'hidden',
  },
  loaderFill: {
    height: '100%',
    backgroundColor: COLORS.gold,
    borderRadius: 4,
  },
  loaderCaption: {
    marginTop: 12,
    fontSize: 12,
    color: COLORS.silverMuted,
    letterSpacing: 0.4,
  },
});
