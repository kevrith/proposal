// Firebase configuration
// You'll need to replace these values with your actual Firebase project credentials
// Get these from Firebase Console > Project Settings > Your apps

export const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

// Storage paths
export const STORAGE_PATHS = {
  PHOTOS: 'photos/',
  MUSIC: 'music/',
};

// Firestore collections
export const COLLECTIONS = {
  QUOTES: 'quotes',
  USER_PROFILE: 'userProfile',
  APP_STATE: 'appState',
};
