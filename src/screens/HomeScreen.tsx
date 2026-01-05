import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../constants/theme';

interface HomeScreenProps {
  onLogout: () => void;
  onRevisitProposal?: () => void;
  onNavigateToGallery?: () => void;
  onNavigateToQuotes?: () => void;
  onNavigateToMusic?: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onLogout,
  onRevisitProposal,
  onNavigateToGallery,
  onNavigateToQuotes,
  onNavigateToMusic,
}) => {
  const handleMusicPress = () => {
    Alert.alert(
      'Coming Soon! 🎵',
      'Music feature will be available in Version 2!',
      [{ text: 'OK' }]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <LinearGradient
        colors={[Colors.primary, Colors.primaryDark]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Swee</Text>
        <Text style={styles.headerSubtitle}>JK</Text>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Welcome!</Text>
          <Text style={styles.messageText}>
            Your journey awaits...
          </Text>
        </View>

        <View style={styles.menuSection}>
          <TouchableOpacity
            style={styles.menuCard}
            onPress={onNavigateToGallery}
            activeOpacity={0.7}
          >
            <Text style={styles.menuIcon}>📷</Text>
            <Text style={styles.menuTitle}>Gallery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuCard}
            onPress={onNavigateToQuotes}
            activeOpacity={0.7}
          >
            <Text style={styles.menuIcon}>💭</Text>
            <Text style={styles.menuTitle}>Quotes</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuCard, styles.comingSoonCard]}
            onPress={handleMusicPress}
            activeOpacity={0.7}
          >
            <Text style={styles.menuIcon}>🎵</Text>
            <View style={styles.menuTitleContainer}>
              <Text style={styles.menuTitle}>Music</Text>
              <Text style={styles.comingSoonBadge}>Coming Soon</Text>
            </View>
          </TouchableOpacity>
        </View>

        {onRevisitProposal && (
          <TouchableOpacity
            style={styles.revisitButton}
            onPress={onRevisitProposal}
          >
            <Text style={styles.revisitText}>💍 Revisit Our Story</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={onLogout}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FontSizes.xxxl,
    fontWeight: FontWeights.bold,
    color: Colors.white,
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.semibold,
    color: Colors.white,
    opacity: 0.9,
    letterSpacing: 3,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  welcomeSection: {
    paddingVertical: Spacing.xl,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
    color: Colors.primary,
    marginBottom: Spacing.sm,
  },
  messageText: {
    fontSize: FontSizes.md,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
  menuSection: {
    flex: 1,
    gap: Spacing.md,
  },
  menuCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    flexDirection: 'row',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuIcon: {
    fontSize: FontSizes.xxxl,
    marginRight: Spacing.md,
  },
  menuTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.text.primary,
    flex: 1,
  },
  comingSoonCard: {
    opacity: 0.7,
  },
  menuTitleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  comingSoonBadge: {
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.semibold,
    color: Colors.white,
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  revisitButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    marginBottom: Spacing.md,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  revisitText: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.white,
  },
  logoutButton: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    marginBottom: Spacing.xl,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  logoutText: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.primary,
  },
});
