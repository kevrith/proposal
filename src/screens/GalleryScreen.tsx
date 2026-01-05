import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  Dimensions,
  StatusBar,
  Image,
  Alert,
  Platform,
  PermissionsAndroid,
  BackHandler,
} from 'react-native';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../constants/theme';
import { photos } from '../data/photos';
import { ZoomableImage } from '../components/ZoomableImage';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const COLUMN_COUNT = 3;
const IMAGE_SIZE = (SCREEN_WIDTH - (Spacing.md * (COLUMN_COUNT + 1))) / COLUMN_COUNT;

interface GalleryScreenProps {
  onBack: () => void;
}

export const GalleryScreen: React.FC<GalleryScreenProps> = ({ onBack }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const fullscreenRef = useRef<FlatList>(null);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      // If fullscreen modal is open, close it instead of going back
      if (selectedIndex !== null) {
        setSelectedIndex(null);
        return true; // Prevent default behavior
      }
      // Otherwise, let the parent navigator handle it
      return false;
    });

    return () => backHandler.remove();
  }, [selectedIndex]);

  const requestStoragePermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Storage Permission',
            message: 'Swee needs access to save photos to your gallery',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  const handleDownload = async () => {
    if (selectedIndex === null) return;

    const hasPermission = await requestStoragePermission();
    if (!hasPermission) {
      Alert.alert('Permission Denied', 'Storage permission is required to save photos');
      return;
    }

    // For now, show a message. Full implementation would use react-native-fs or similar
    Alert.alert(
      'Download',
      'Photo download feature requires additional setup. For now, you can take a screenshot!',
      [{ text: 'OK' }]
    );
  };

  const handleClose = () => {
    setSelectedIndex(null);
  };

  const renderPhoto = ({ item, index }: { item: typeof photos[0]; index: number }) => (
    <TouchableOpacity
      style={styles.photoContainer}
      onPress={() => {
        setSelectedIndex(index);
        setTimeout(() => {
          fullscreenRef.current?.scrollToIndex({ index, animated: false });
        }, 100);
      }}
      activeOpacity={0.8}
    >
      <Image
        source={item.source}
        style={styles.photo}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  const renderFullscreenImage = ({ item, index }: { item: typeof photos[0]; index: number }) => (
    <View style={styles.fullscreenImageContainer}>
      <ZoomableImage source={item.source} />
      <View style={styles.imageCounter}>
        <Text style={styles.imageCounterText}>
          {index + 1} / {photos.length}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Our Memories</Text>
        <View style={styles.backButton} />
      </View>

      {/* Gallery Grid */}
      <FlatList
        data={photos}
        renderItem={renderPhoto}
        keyExtractor={(item) => item.id}
        numColumns={COLUMN_COUNT}
        contentContainerStyle={styles.galleryContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Fullscreen Modal with Swipe */}
      <Modal
        visible={selectedIndex !== null}
        transparent
        animationType="fade"
        onRequestClose={handleClose}
      >
        <View style={styles.modalContainer}>
          <StatusBar barStyle="light-content" backgroundColor="rgba(0,0,0,0.95)" />

          {/* Swipeable Image Gallery */}
          <FlatList
            ref={fullscreenRef}
            data={photos}
            renderItem={renderFullscreenImage}
            keyExtractor={(item) => item.id}
            horizontal
            pagingEnabled
            scrollEnabled={true}
            showsHorizontalScrollIndicator={false}
            initialScrollIndex={selectedIndex || 0}
            getItemLayout={(_data, index) => ({
              length: SCREEN_WIDTH,
              offset: SCREEN_WIDTH * index,
              index,
            })}
            onScrollToIndexFailed={(info) => {
              setTimeout(() => {
                fullscreenRef.current?.scrollToIndex({
                  index: info.index,
                  animated: false,
                });
              }, 100);
            }}
          />

          {/* Control Buttons */}
          <View style={styles.controlsContainer}>
            <TouchableOpacity
              style={styles.controlButton}
              onPress={handleClose}
            >
              <Text style={styles.controlIcon}>✕</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.controlButton}
              onPress={handleDownload}
            >
              <Text style={styles.controlIcon}>↓</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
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
  galleryContent: {
    padding: Spacing.md,
  },
  photoContainer: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    margin: Spacing.xs,
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
    backgroundColor: Colors.gray.light,
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
  },
  fullscreenImageContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullscreenImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  imageCounter: {
    position: 'absolute',
    bottom: 100,
    alignSelf: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  imageCounterText: {
    color: Colors.white,
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
  },
  controlsContainer: {
    position: 'absolute',
    top: Spacing.xl,
    right: Spacing.lg,
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  controlButton: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlIcon: {
    fontSize: FontSizes.xxl,
    color: Colors.white,
    fontWeight: FontWeights.bold,
  },
});
