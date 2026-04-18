import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Animated,
  Easing,
  ScrollView,
} from 'react-native';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

type Role = 'admin' | 'seller';
type AuthStep = 'idle' | 'logo' | 'faceid' | 'dots';

export default function AccesoScreen() {
  const [role, setRole] = useState<Role>('admin');
  const [authStep, setAuthStep] = useState<AuthStep>('idle');
  const [isLoading, setIsLoading] = useState(false);

  const overlayOpacity = useRef(new Animated.Value(0)).current;
  const cardScale = useRef(new Animated.Value(0.9)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;

  const dot1 = useRef(new Animated.Value(0.35)).current;
  const dot2 = useRef(new Animated.Value(0.35)).current;
  const dot3 = useRef(new Animated.Value(0.35)).current;

  const startDotsAnimation = () => {
    const makePulse = (animatedValue: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(animatedValue, {
            toValue: 1,
            duration: 350,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(animatedValue, {
            toValue: 0.35,
            duration: 350,
            easing: Easing.in(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );

    Animated.parallel([
      makePulse(dot1, 0),
      makePulse(dot2, 150),
      makePulse(dot3, 300),
    ]).start();
  };

  const resetAnimatedValues = () => {
    overlayOpacity.setValue(0);
    cardScale.setValue(0.9);
    cardOpacity.setValue(0);
    dot1.setValue(0.35);
    dot2.setValue(0.35);
    dot3.setValue(0.35);
  };

  const handleIngresar = async () => {
    if (isLoading) return;

    setIsLoading(true);
    setAuthStep('logo');

    Animated.timing(overlayOpacity, {
      toValue: 1,
      duration: 250,
      useNativeDriver: true,
    }).start();

    Animated.parallel([
      Animated.timing(cardOpacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(cardScale, {
        toValue: 1,
        duration: 260,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      setAuthStep('faceid');
    }, 900);

    setTimeout(() => {
      setAuthStep('dots');
      startDotsAnimation();
    }, 1800);

    setTimeout(() => {
      setIsLoading(false);
      setAuthStep('idle');
      router.replace('/(tabs)');
    }, 3000);
  };

  useEffect(() => {
    return () => {
      resetAnimatedValues();
    };
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logoArea}>
          <Text style={styles.logo}>deuna!</Text>
          <View style={styles.logoBadge}>
            <Text style={styles.logoBadgeText}>Negocios</Text>
          </View>
        </View>

        <View style={styles.qrFrame}>
          <View style={[styles.corner, styles.cornerTopLeft]} />
          <View style={[styles.corner, styles.cornerTopRight]} />
          <View style={[styles.corner, styles.cornerBottomLeft]} />
          <View style={[styles.corner, styles.cornerBottomRight]} />

          <View style={styles.qrBox}>
            <View style={styles.fakeQr}>
              <Text style={styles.fakeQrText}>QR</Text>
            </View>

            <View style={styles.qrCenterLogo}>
              <Text style={styles.qrCenterLogoText}>d!</Text>
            </View>
          </View>
        </View>

        <Text style={styles.mainText}>Cobra con este QR o Nro de cuenta</Text>

        <View style={styles.accountRow}>
          <Text style={styles.accountText}>Nro. ******9736</Text>
          <TouchableOpacity style={styles.accountIcon}>
            <Feather name="eye-off" size={23} color="#5B1FA6" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.accountIcon}>
            <Feather name="share-2" size={22} color="#5B1FA6" />
          </TouchableOpacity>
        </View>

        <View style={styles.roleWrap}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setRole('admin')}
            style={[styles.roleButton, role === 'admin' && styles.roleButtonActive]}
          >
            <Text style={[styles.roleText, role === 'admin' && styles.roleTextActive]}>
              Administrador
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setRole('seller')}
            style={[styles.roleButton, role === 'seller' && styles.roleButtonActive]}
          >
            <Text style={[styles.roleText, role === 'seller' && styles.roleTextActive]}>
              Vendedor
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.verifyTitle}>Verificar un cobro</Text>

        <View style={styles.verifyRow}>
          <TouchableOpacity style={styles.verifyItem}>
            <View style={styles.verifyCircle}>
              <Ionicons name="logo-whatsapp" size={28} color="#1B1B1B" />
            </View>
            <Text style={styles.verifyLabel}>Por whatsapp</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.verifyItem}>
            <View style={styles.verifyCircle}>
              <MaterialCommunityIcons name="qrcode-scan" size={26} color="#1B1B1B" />
            </View>
            <Text style={styles.verifyLabel}>Escaneando QR</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.enterButton, isLoading && styles.enterButtonDisabled]}
          activeOpacity={0.9}
          onPress={handleIngresar}
          disabled={isLoading}
        >
          <Text style={styles.enterButtonText}>Ingresar</Text>
        </TouchableOpacity>
      </ScrollView>

      {authStep !== 'idle' && (
        <Animated.View style={[styles.overlay, { opacity: overlayOpacity }]}>
          {authStep === 'logo' && (
            <Animated.View
              style={[
                styles.centeredBlock,
                {
                  opacity: cardOpacity,
                  transform: [{ scale: cardScale }],
                },
              ]}
            >
              <Text style={styles.overlayLogo}>d!</Text>
              <Text style={styles.overlayText}>Espera un momento</Text>
            </Animated.View>
          )}

          {authStep === 'faceid' && (
            <Animated.View
              style={[
                styles.centeredBlock,
                {
                  opacity: cardOpacity,
                  transform: [{ scale: cardScale }],
                },
              ]}
            >
              <View style={styles.faceCard}>
                <Ionicons name="checkmark-circle-outline" size={76} color="#FFFFFF" />
                <Text style={styles.faceCardText}>Face ID</Text>
              </View>
              <Text style={styles.overlayText}>Espera un momento</Text>
            </Animated.View>
          )}

          {authStep === 'dots' && (
            <View style={styles.centeredBlock}>
              <View style={styles.dotsRow}>
                <Animated.View style={[styles.dot, { opacity: dot1, transform: [{ scale: dot1 }] }]} />
                <Animated.View style={[styles.dot, { opacity: dot2, transform: [{ scale: dot2 }] }]} />
                <Animated.View style={[styles.dot, { opacity: dot3, transform: [{ scale: dot3 }] }]} />
              </View>
              <Text style={styles.overlayText}>Espera un momento</Text>
            </View>
          )}
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 20,
  },
  logoArea: {
    alignItems: 'center',
    marginTop: 10,
  },
  logo: {
    color: '#5B1FA6',
    fontSize: 46,
    fontWeight: '900',
    fontStyle: 'italic',
    letterSpacing: -1,
  },
  logoBadge: {
    marginTop: 2,
    backgroundColor: '#0A8C8F',
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 6,
  },
  logoBadgeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  qrFrame: {
    marginTop: 34,
    height: 360,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderColor: '#DADBE7',
  },
  cornerTopLeft: {
    top: 10,
    left: 22,
    borderTopWidth: 4,
    borderLeftWidth: 4,
  },
  cornerTopRight: {
    top: 10,
    right: 22,
    borderTopWidth: 4,
    borderRightWidth: 4,
  },
  cornerBottomLeft: {
    bottom: 10,
    left: 22,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
  },
  cornerBottomRight: {
    bottom: 10,
    right: 22,
    borderBottomWidth: 4,
    borderRightWidth: 4,
  },
  qrBox: {
    width: 260,
    height: 260,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fakeQr: {
    width: 240,
    height: 240,
    backgroundColor: '#111',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fakeQrText: {
    color: '#fff',
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: 2,
  },
  qrCenterLogo: {
    position: 'absolute',
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrCenterLogoText: {
    color: '#5B1FA6',
    fontSize: 28,
    fontWeight: '900',
    fontStyle: 'italic',
  },

  mainText: {
    marginTop: 8,
    textAlign: 'center',
    fontSize: 18,
    color: '#181818',
    fontWeight: '600',
  },
  accountRow: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  accountText: {
    fontSize: 17,
    color: '#9AA0AE',
    fontWeight: '700',
  },
  accountIcon: {
    marginLeft: 18,
  },

  roleWrap: {
    marginTop: 54,
    backgroundColor: '#F4F4F6',
    borderRadius: 999,
    padding: 4,
    flexDirection: 'row',
  },
  roleButton: {
    flex: 1,
    height: 52,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  roleButtonActive: {
    backgroundColor: '#FFFFFF',
  },
  roleText: {
    fontSize: 17,
    color: '#7A808D',
    fontWeight: '500',
  },
  roleTextActive: {
    color: '#5B1FA6',
    fontWeight: '700',
  },

  verifyTitle: {
    marginTop: 30,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: '#364152',
  },
  verifyRow: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 42,
  },
  verifyItem: {
    alignItems: 'center',
  },
  verifyCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F2EAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  verifyLabel: {
    fontSize: 15,
    color: '#4B5362',
    fontWeight: '500',
  },

  enterButton: {
    marginTop: 32,
    marginBottom: 0,
    height: 78,
    borderRadius: 18,
    backgroundColor: '#5B1FA6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  enterButtonDisabled: {
    opacity: 0.9,
  },
  enterButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.92)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  centeredBlock: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlayLogo: {
    color: '#4B1C89',
    fontSize: 78,
    fontWeight: '900',
    fontStyle: 'italic',
    letterSpacing: -2,
  },
  overlayText: {
    marginTop: 18,
    fontSize: 18,
    color: '#111111',
    fontWeight: '400',
    textAlign: 'center',
  },

  faceCard: {
    width: 170,
    height: 170,
    borderRadius: 18,
    backgroundColor: '#5C5C63',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  faceCardText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 10,
  },

  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#2ED5B5',
    marginHorizontal: 8,
  },
});