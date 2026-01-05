import storage from '@react-native-firebase/storage';
import firestore from '@react-native-firebase/firestore';
import { STORAGE_PATHS, COLLECTIONS } from '../config/firebase';

export interface FirebasePhoto {
  id: string;
  url: string;
  uploadedAt: number;
  order: number;
}

export interface FirebaseQuote {
  id: string;
  text: string;
  type: 'romantic' | 'personal';
  author?: string;
  addedAt: number;
}

export interface FirebaseSong {
  id: string;
  title: string;
  artist?: string;
  audioUrl: string;
  duration: string;
  addedAt: number;
  order: number;
}

// Gallery functions
export const fetchPhotos = async (): Promise<FirebasePhoto[]> => {
  try {
    const snapshot = await firestore()
      .collection('gallery')
      .orderBy('order', 'asc')
      .get();

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as FirebasePhoto));
  } catch (error) {
    console.error('Error fetching photos:', error);
    return [];
  }
};

export const getPhotoDownloadUrl = async (photoPath: string): Promise<string | null> => {
  try {
    const url = await storage().ref(photoPath).getDownloadURL();
    return url;
  } catch (error) {
    console.error('Error getting photo URL:', error);
    return null;
  }
};

// Quotes functions
export const fetchQuotes = async (): Promise<FirebaseQuote[]> => {
  try {
    const snapshot = await firestore()
      .collection(COLLECTIONS.QUOTES)
      .orderBy('addedAt', 'desc')
      .get();

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as FirebaseQuote));
  } catch (error) {
    console.error('Error fetching quotes:', error);
    return [];
  }
};

// Music functions
export const fetchSongs = async (): Promise<FirebaseSong[]> => {
  try {
    const snapshot = await firestore()
      .collection('music')
      .orderBy('order', 'asc')
      .get();

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as FirebaseSong));
  } catch (error) {
    console.error('Error fetching songs:', error);
    return [];
  }
};

export const getSongDownloadUrl = async (songPath: string): Promise<string | null> => {
  try {
    const url = await storage().ref(songPath).getDownloadURL();
    return url;
  } catch (error) {
    console.error('Error getting song URL:', error);
    return null;
  }
};

// Upload functions (for admin use)
export const uploadPhoto = async (uri: string, filename: string): Promise<string | null> => {
  try {
    const reference = storage().ref(`${STORAGE_PATHS.PHOTOS}${filename}`);
    await reference.putFile(uri);
    return await reference.getDownloadURL();
  } catch (error) {
    console.error('Error uploading photo:', error);
    return null;
  }
};

export const uploadSong = async (uri: string, filename: string): Promise<string | null> => {
  try {
    const reference = storage().ref(`${STORAGE_PATHS.MUSIC}${filename}`);
    await reference.putFile(uri);
    return await reference.getDownloadURL();
  } catch (error) {
    console.error('Error uploading song:', error);
    return null;
  }
};

// Add quote to Firestore
export const addQuote = async (quote: Omit<FirebaseQuote, 'id'>): Promise<boolean> => {
  try {
    await firestore().collection(COLLECTIONS.QUOTES).add(quote);
    return true;
  } catch (error) {
    console.error('Error adding quote:', error);
    return false;
  }
};
