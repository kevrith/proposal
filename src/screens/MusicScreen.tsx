import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../constants/theme';
import { songs, Song } from '../data/music';

interface MusicScreenProps {
  onBack: () => void;
}

export const MusicScreen: React.FC<MusicScreenProps> = ({ onBack }) => {
  const [currentSongId, setCurrentSongId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const handlePlayPause = (songId: string) => {
    if (currentSongId === songId) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSongId(songId);
      setIsPlaying(true);
      setProgress(0);
    }
  };

  const handleNext = () => {
    if (!currentSongId) return;
    const currentIndex = songs.findIndex(s => s.id === currentSongId);
    if (currentIndex < songs.length - 1) {
      setCurrentSongId(songs[currentIndex + 1].id);
      setProgress(0);
    }
  };

  const handlePrevious = () => {
    if (!currentSongId) return;
    const currentIndex = songs.findIndex(s => s.id === currentSongId);
    if (currentIndex > 0) {
      setCurrentSongId(songs[currentIndex - 1].id);
      setProgress(0);
    }
  };

  const renderSong = ({ item }: { item: Song }) => {
    const isCurrentSong = item.id === currentSongId;
    const isCurrentPlaying = isCurrentSong && isPlaying;

    return (
      <TouchableOpacity
        style={[
          styles.songItem,
          isCurrentSong && styles.songItemActive,
        ]}
        onPress={() => handlePlayPause(item.id)}
        activeOpacity={0.7}
      >
        <View style={styles.songInfo}>
          <Text style={[styles.songTitle, isCurrentSong && styles.songTitleActive]}>
            {item.title}
          </Text>
          {item.artist && (
            <Text style={[styles.songArtist, isCurrentSong && styles.songArtistActive]}>
              {item.artist}
            </Text>
          )}
        </View>

        <View style={styles.songRight}>
          <Text style={[styles.duration, isCurrentSong && styles.durationActive]}>
            {item.duration}
          </Text>
          <TouchableOpacity
            style={styles.playButton}
            onPress={() => handlePlayPause(item.id)}
          >
            <Text style={styles.playIcon}>
              {isCurrentPlaying ? '⏸' : '▶️'}
            </Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  const currentSong = songs.find(s => s.id === currentSongId);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      <LinearGradient
        colors={[Colors.primary, Colors.primaryDark]}
        style={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Our Playlist</Text>
          <View style={styles.backButton} />
        </View>

        {/* Current Playing Section */}
        {currentSong && (
          <View style={styles.nowPlayingSection}>
            <View style={styles.albumArt}>
              <Text style={styles.musicNote}>🎵</Text>
            </View>

            <Text style={styles.nowPlayingTitle}>{currentSong.title}</Text>
            {currentSong.artist && (
              <Text style={styles.nowPlayingArtist}>{currentSong.artist}</Text>
            )}

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
              <View style={styles.timeContainer}>
                <Text style={styles.timeText}>0:00</Text>
                <Text style={styles.timeText}>{currentSong.duration}</Text>
              </View>
            </View>

            {/* Playback Controls */}
            <View style={styles.controls}>
              <TouchableOpacity
                style={styles.controlButton}
                onPress={handlePrevious}
              >
                <Text style={styles.controlIcon}>⏮️</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.mainControlButton}
                onPress={() => handlePlayPause(currentSong.id)}
              >
                <Text style={styles.mainControlIcon}>
                  {isPlaying ? '⏸' : '▶️'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.controlButton}
                onPress={handleNext}
              >
                <Text style={styles.controlIcon}>⏭️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Playlist */}
        <View style={styles.playlistSection}>
          <Text style={styles.playlistTitle}>Playlist</Text>
          <FlatList
            data={songs}
            renderItem={renderSong}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.playlistContent}
          />
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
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
  nowPlayingSection: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
    alignItems: 'center',
  },
  albumArt: {
    width: 200,
    height: 200,
    borderRadius: BorderRadius.xl,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  musicNote: {
    fontSize: 80,
  },
  nowPlayingTitle: {
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
    color: Colors.white,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  nowPlayingArtist: {
    fontSize: FontSizes.md,
    color: Colors.white,
    opacity: 0.8,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  progressContainer: {
    width: '100%',
    marginVertical: Spacing.lg,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.white,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.xs,
  },
  timeText: {
    fontSize: FontSizes.xs,
    color: Colors.white,
    opacity: 0.7,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    marginTop: Spacing.md,
  },
  controlButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlIcon: {
    fontSize: 28,
  },
  mainControlButton: {
    width: 70,
    height: 70,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  mainControlIcon: {
    fontSize: 32,
  },
  playlistSection: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    paddingTop: Spacing.lg,
  },
  playlistTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
    color: Colors.white,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  playlistContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  songItemActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.white,
    marginBottom: Spacing.xs,
  },
  songTitleActive: {
    color: Colors.white,
  },
  songArtist: {
    fontSize: FontSizes.sm,
    color: Colors.white,
    opacity: 0.7,
  },
  songArtistActive: {
    opacity: 0.9,
  },
  songRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  duration: {
    fontSize: FontSizes.sm,
    color: Colors.white,
    opacity: 0.7,
  },
  durationActive: {
    opacity: 0.9,
  },
  playButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 20,
  },
});
