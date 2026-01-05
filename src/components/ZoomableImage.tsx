import React from 'react';
import { Image, StyleSheet, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface ZoomableImageProps {
  source: any;
}

export const ZoomableImage: React.FC<ZoomableImageProps> = ({ source }) => {
  // For simplicity, just render the image without zoom for now
  // This avoids the reanimated build issue
  return (
    <Image
      source={source}
      style={styles.image}
      resizeMode="contain"
    />
  );
};

const styles = StyleSheet.create({
  image: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
});
