import React, { useState, useEffect } from 'react';
import { BackHandler } from 'react-native';
import { ProposalScreen } from '../screens/ProposalScreen';
import { ApologyScreen } from '../screens/ApologyScreen';
import { ThankYouScreen } from '../screens/ThankYouScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { GalleryScreen } from '../screens/GalleryScreen';
import { QuotesScreen } from '../screens/QuotesScreen';
import { MusicScreen } from '../screens/MusicScreen';
import {
  getUserProfile,
  updateProposalResponse,
  updateApologyResponse,
} from '../utils/secureStorage';

type Screen = 'proposal' | 'apology' | 'thankYou' | 'home' | 'gallery' | 'quotes' | 'music';

interface MainNavigatorProps {
  onLogout: () => void;
}

export const MainNavigator: React.FC<MainNavigatorProps> = ({ onLogout }) => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('proposal');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUserState();
  }, []);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      // Handle back button based on current screen
      if (currentScreen === 'gallery' || currentScreen === 'quotes' || currentScreen === 'music') {
        setCurrentScreen('home');
        return true; // Prevent default behavior
      }
      if (currentScreen === 'home') {
        // On home screen, don't exit app - do nothing
        return true; // Prevent default behavior
      }
      // For other screens (proposal, apology, thankYou), allow default behavior
      return false;
    });

    return () => backHandler.remove();
  }, [currentScreen]);

  const checkUserState = async () => {
    const profile = await getUserProfile();

    if (profile) {
      // If both responses are yes, go directly to home
      if (profile.proposalResponse === 'yes' && profile.apologyResponse === 'yes') {
        setCurrentScreen('home');
      }
      // If proposal was answered but not apology, show apology
      else if (profile.hasSeenProposal) {
        setCurrentScreen('apology');
      }
      // Otherwise start with proposal
      else {
        setCurrentScreen('proposal');
      }
    }

    setLoading(false);
  };

  const handleProposalYes = async () => {
    await updateProposalResponse('yes');
    setCurrentScreen('thankYou');
  };

  const handleProposalNo = async () => {
    await updateProposalResponse('no');
    setCurrentScreen('apology');
  };

  const handleApologyYes = async () => {
    await updateApologyResponse('yes');
    setCurrentScreen('thankYou');
  };

  const handleApologyNo = async () => {
    await updateApologyResponse('no');
    // Loop back to proposal
    setCurrentScreen('proposal');
  };

  const handleThankYouContinue = () => {
    setCurrentScreen('home');
  };

  if (loading) {
    return null; // Or a loading screen
  }

  switch (currentScreen) {
    case 'proposal':
      return (
        <ProposalScreen
          onYes={handleProposalYes}
          onNo={handleProposalNo}
        />
      );

    case 'apology':
      return (
        <ApologyScreen
          onYes={handleApologyYes}
          onNo={handleApologyNo}
        />
      );

    case 'thankYou':
      return (
        <ThankYouScreen
          onContinue={handleThankYouContinue}
        />
      );

    case 'home':
      return (
        <HomeScreen
          onLogout={onLogout}
          onRevisitProposal={() => setCurrentScreen('proposal')}
          onNavigateToGallery={() => setCurrentScreen('gallery')}
          onNavigateToQuotes={() => setCurrentScreen('quotes')}
          onNavigateToMusic={() => setCurrentScreen('music')}
        />
      );

    case 'gallery':
      return (
        <GalleryScreen
          onBack={() => setCurrentScreen('home')}
        />
      );

    case 'quotes':
      return (
        <QuotesScreen
          onBack={() => setCurrentScreen('home')}
        />
      );

    case 'music':
      return (
        <MusicScreen
          onBack={() => setCurrentScreen('home')}
        />
      );

    default:
      return null;
  }
};
