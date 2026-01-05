export interface Song {
  id: string;
  title: string;
  artist?: string;
  duration: string;
  // For local audio files
  source: any; // require() path
}

// INSTRUCTIONS:
// 1. Add your music files to: src/assets/music/
// 2. Name them: song1.mp3, song2.mp3, etc.
// 3. Uncomment and update the require paths below

export const songs: Song[] = [
  // Example format - uncomment and duplicate for your songs:
  // {
  //   id: '1',
  //   title: 'Perfect',
  //   artist: 'Ed Sheeran',
  //   duration: '4:23',
  //   source: require('../assets/music/perfect.mp3'),
  // },
  // {
  //   id: '2',
  //   title: 'A Thousand Years',
  //   artist: 'Christina Perri',
  //   duration: '4:45',
  //   source: require('../assets/music/thousand_years.mp3'),
  // },
  // Add all 10 songs here...

  // Temporary placeholder songs (remove when you add real ones)
  {
    id: 'placeholder1',
    title: 'Our Song',
    artist: 'Artist Name',
    duration: '3:45',
    source: null, // Will show UI only for now
  },
  {
    id: 'placeholder2',
    title: 'Perfect',
    artist: 'Ed Sheeran',
    duration: '4:23',
    source: null,
  },
  {
    id: 'placeholder3',
    title: 'A Thousand Years',
    artist: 'Christina Perri',
    duration: '4:45',
    source: null,
  },
];
