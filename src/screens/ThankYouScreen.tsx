import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../constants/theme';

interface ThankYouScreenProps {
  onContinue: () => void;
}

export const ThankYouScreen: React.FC<ThankYouScreenProps> = ({ onContinue }) => {
  return (
    <LinearGradient
      colors={[Colors.primary, Colors.primaryLight]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.decorativeTop}>
            <Text style={styles.emoji}>💝</Text>
          </View>

          <View style={styles.messageContainer}>
            <Text style={styles.thankYouTitle}>Thank You</Text>

            <Text style={styles.message}>
              Thank you for the years we've been together and how you've been patient with me traversing this world.
            </Text>

            <Text style={styles.message}>
              Thank you for working together, staying together, creating memories together.
            </Text>

            <Text style={styles.message}>
              Thank you for never pressuring me.
            </Text>

            <Text style={[styles.message, styles.loveMessage]}>
              I love you.
            </Text>
          </View>

          <View style={styles.decorativeBottom}>
            <Text style={styles.hearts}>❤️ 💙 ❤️</Text>
          </View>

          <TouchableOpacity
            style={styles.continueButton}
            onPress={onContinue}
            activeOpacity={0.8}
          >
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xxl,
  },
  decorativeTop: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  emoji: {
    fontSize: 60,
  },
  messageContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  thankYouTitle: {
    fontSize: FontSizes.xxxl,
    fontWeight: FontWeights.bold,
    color: Colors.white,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  message: {
    fontSize: FontSizes.md,
    color: Colors.white,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing.md,
    fontWeight: FontWeights.regular,
  },
  loveMessage: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    marginTop: Spacing.md,
    marginBottom: 0,
  },
  decorativeBottom: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  hearts: {
    fontSize: 32,
  },
  continueButton: {
    backgroundColor: Colors.white,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    marginTop: Spacing.lg,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  continueButtonText: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.primary,
  },
});
