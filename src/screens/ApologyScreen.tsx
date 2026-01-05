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

interface ApologyScreenProps {
  onYes: () => void;
  onNo: () => void;
}

export const ApologyScreen: React.FC<ApologyScreenProps> = ({ onYes, onNo }) => {
  return (
    <LinearGradient
      colors={[Colors.primaryDark, Colors.primary]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor={Colors.primaryDark} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.decorativeTop}>
            <Text style={styles.emoji}>🙏</Text>
          </View>

          <View style={styles.messageContainer}>
            <Text style={styles.message}>
              There were moments you needed me and I wasn't there.
            </Text>
            <Text style={styles.message}>
              I forgot to put your needs first when it mattered most.
            </Text>
            <Text style={styles.message}>
              I can't change the past, but I can promise you my future.
            </Text>
            <Text style={[styles.message, styles.questionMessage]}>
              Will you forgive me and give me another chance?
            </Text>
          </View>

          <View style={styles.decorativeBottom}>
            <Text style={styles.stars}>💙 ✨ 💙</Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.yesButton]}
              onPress={onYes}
              activeOpacity={0.8}
            >
              <Text style={styles.yesButtonText}>Yes</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.noButton]}
              onPress={onNo}
              activeOpacity={0.8}
            >
              <Text style={styles.noButtonText}>No</Text>
            </TouchableOpacity>
          </View>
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
  message: {
    fontSize: FontSizes.lg,
    color: Colors.white,
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: Spacing.md,
    fontWeight: FontWeights.regular,
  },
  questionMessage: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.semibold,
    marginBottom: 0,
    marginTop: Spacing.md,
  },
  decorativeBottom: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  stars: {
    fontSize: 32,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  button: {
    flex: 1,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  yesButton: {
    backgroundColor: Colors.white,
  },
  noButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 2,
    borderColor: Colors.white,
  },
  yesButtonText: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.primaryDark,
  },
  noButtonText: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.white,
  },
});
