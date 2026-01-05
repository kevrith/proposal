import AsyncStorage from '@react-native-async-storage/async-storage';
import CryptoJS from 'crypto-js';
import { UserProfile } from '../types/auth';

const STORAGE_KEYS = {
  USER_PROFILE: '@swee_user_profile',
  FIRST_LAUNCH: '@swee_first_launch',
};

export const hashPin = (pin: string): string => {
  return CryptoJS.SHA256(pin).toString();
};

export const verifyPin = (pin: string, hashedPin: string): boolean => {
  return hashPin(pin) === hashedPin;
};

export const saveUserProfile = async (profile: UserProfile): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  } catch (error) {
    console.error('Error saving user profile:', error);
    throw new Error('Failed to save user profile');
  }
};

export const getUserProfile = async (): Promise<UserProfile | null> => {
  try {
    const profileData = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    if (!profileData) {
      return null;
    }
    return JSON.parse(profileData) as UserProfile;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
};

export const createInitialPin = async (pin: string): Promise<UserProfile> => {
  const profile: UserProfile = {
    userId: 'user_001',
    pinHash: hashPin(pin),
    pinHint: 'Your D.O.B',
    hasSeenProposal: false,
    proposalResponse: 'pending',
    apologyResponse: 'pending',
    lastLoginDate: Date.now(),
  };

  await saveUserProfile(profile);
  await AsyncStorage.setItem(STORAGE_KEYS.FIRST_LAUNCH, 'false');
  return profile;
};

export const isFirstLaunch = async (): Promise<boolean> => {
  try {
    const firstLaunch = await AsyncStorage.getItem(STORAGE_KEYS.FIRST_LAUNCH);
    return firstLaunch === null;
  } catch (error) {
    console.error('Error checking first launch:', error);
    return true;
  }
};

export const updateLastLogin = async (): Promise<void> => {
  try {
    const profile = await getUserProfile();
    if (profile) {
      profile.lastLoginDate = Date.now();
      await saveUserProfile(profile);
    }
  } catch (error) {
    console.error('Error updating last login:', error);
  }
};

export const updateProposalResponse = async (response: 'yes' | 'no'): Promise<void> => {
  try {
    const profile = await getUserProfile();
    if (profile) {
      profile.proposalResponse = response;
      profile.hasSeenProposal = true;
      await saveUserProfile(profile);
    }
  } catch (error) {
    console.error('Error updating proposal response:', error);
  }
};

export const updateApologyResponse = async (response: 'yes' | 'no'): Promise<void> => {
  try {
    const profile = await getUserProfile();
    if (profile) {
      profile.apologyResponse = response;
      await saveUserProfile(profile);
    }
  } catch (error) {
    console.error('Error updating apology response:', error);
  }
};

export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};
