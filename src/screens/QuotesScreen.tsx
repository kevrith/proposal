import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../constants/theme';
import { quotes, Quote } from '../data/quotes';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Galaxy-themed gradient colors
const GRADIENT_COLORS = [
  ['#1a1a2e', '#16213e', '#0f3460'],
  ['#0f0c29', '#302b63', '#24243e'],
  ['#200122', '#6f0000', '#3a1c71'],
  ['#000428', '#004e92', '#1a2a6c'],
  ['#141e30', '#243b55', '#1e3c72'],
];

interface QuotesScreenProps {
  onBack: () => void;
}

export const QuotesScreen: React.FC<QuotesScreenProps> = ({ onBack }) => {
  const renderQuote = ({ item, index }: { item: Quote; index: number }) => {
    const gradientColors = GRADIENT_COLORS[index % GRADIENT_COLORS.length];

    return (
      <View style={styles.quoteContainer}>
        <LinearGradient
          colors={gradientColors}
          style={styles.quoteCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {/* Decorative stars */}
          <View style={styles.decorativeTop}>
            <Text style={styles.star}>✨</Text>
            <Text style={styles.star}>⭐</Text>
            <Text style={styles.star}>✨</Text>
          </View>

          <View style={styles.quoteContent}>
            <Text style={styles.quoteText}>{item.text}</Text>

            {item.type === 'romantic' && item.author && (
              <Text style={styles.author}>— {item.author}</Text>
            )}

            {item.type === 'personal' && (
              <Text style={styles.personalTag}>💙 From Me to You</Text>
            )}
          </View>

          {/* Decorative bottom */}
          <View style={styles.decorativeBottom}>
            <Text style={styles.star}>💫</Text>
          </View>
        </LinearGradient>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Love Quotes</Text>
        <View style={styles.backButton} />
      </View>

      {/* Quotes List */}
      <FlatList
        data={quotes}
        renderItem={renderQuote}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={SCREEN_HEIGHT - 120}
        decelerationRate="fast"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  header: {
    backgroundColor: Colors.primary,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
    paddingHorizontal: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: FontSizes.xxl,
    color: Colors.white,
    fontWeight: FontWeights.bold,
  },
  headerTitle: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.white,
  },
  quoteContainer: {
    height: SCREEN_HEIGHT - 120,
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  quoteCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    minHeight: 400,
    justifyContent: 'space-between',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 16,
  },
  decorativeTop: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.lg,
    marginBottom: Spacing.md,
  },
  star: {
    fontSize: 24,
  },
  quoteContent: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: Spacing.xl,
  },
  quoteText: {
    fontSize: FontSizes.xl,
    lineHeight: 32,
    color: Colors.white,
    textAlign: 'center',
    fontWeight: FontWeights.regular,
  },
  author: {
    fontSize: FontSizes.md,
    color: Colors.white,
    textAlign: 'center',
    marginTop: Spacing.lg,
    fontStyle: 'italic',
    opacity: 0.8,
  },
  personalTag: {
    fontSize: FontSizes.md,
    color: Colors.white,
    textAlign: 'center',
    marginTop: Spacing.lg,
    fontWeight: FontWeights.semibold,
    opacity: 0.9,
  },
  decorativeBottom: {
    alignItems: 'center',
    marginTop: Spacing.md,
  },
});
