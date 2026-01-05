import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { PinInput } from '../components/PinInput';
import { Colors, Spacing, FontSizes, FontWeights } from '../constants/theme';

interface PinEntryScreenProps {
  onAuthenticated: () => void;
}

export const PinEntryScreen: React.FC<PinEntryScreenProps> = ({
  onAuthenticated,
}) => {
  const [pinError, setPinError] = useState(false);

  const handlePinComplete = async (pin: string) => {
    // Hard-coded PIN: 0301
    const CORRECT_PIN = '0301';

    if (pin === CORRECT_PIN) {
      setPinError(false);
      onAuthenticated();
    } else {
      setPinError(true);
      setTimeout(() => setPinError(false), 500);
    }
  };

  return (
    <LinearGradient
      colors={[Colors.primary, Colors.primaryDark]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.appName}>Swee</Text>
          <Text style={styles.initials}>JK</Text>
        </View>

        <View style={styles.pinSection}>
          <Text style={styles.title}>Enter Your PIN</Text>
          <Text style={styles.subtitle}>Enter PIN to continue</Text>

          <View style={styles.pinInputContainer}>
            <PinInput
              onComplete={handlePinComplete}
              error={pinError}
              autoFocus={true}
            />
          </View>

          {pinError && (
            <Text style={styles.errorText}>Incorrect PIN. Please try again.</Text>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Made with love for you</Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: Spacing.xxl,
  },
  header: {
    alignItems: 'center',
    paddingTop: Spacing.xl,
  },
  appName: {
    fontSize: FontSizes.xxxl,
    fontWeight: FontWeights.bold,
    color: Colors.white,
    marginBottom: Spacing.sm,
  },
  initials: {
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.semibold,
    color: Colors.white,
    opacity: 0.9,
    letterSpacing: 4,
  },
  pinSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
  },
  title: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.semibold,
    color: Colors.white,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FontSizes.md,
    color: Colors.white,
    opacity: 0.8,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  pinInputContainer: {
    marginVertical: Spacing.lg,
  },
  errorText: {
    marginTop: Spacing.md,
    fontSize: FontSizes.sm,
    color: '#FFE5E5',
    textAlign: 'center',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: Spacing.md,
  },
  footerText: {
    fontSize: FontSizes.sm,
    color: Colors.white,
    opacity: 0.7,
  },
});
