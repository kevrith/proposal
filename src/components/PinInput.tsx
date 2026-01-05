import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Animated,
  Vibration,
} from 'react-native';
import { Colors, Spacing, BorderRadius } from '../constants/theme';

interface PinInputProps {
  length?: number;
  onComplete: (pin: string) => void;
  error?: boolean;
  autoFocus?: boolean;
}

export const PinInput: React.FC<PinInputProps> = ({
  length = 4,
  onComplete,
  error = false,
  autoFocus = true,
}) => {
  const [pin, setPin] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const shakeAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (error) {
      Vibration.vibrate(500);
      Animated.sequence([
        Animated.timing(shakeAnimation, {
          toValue: 10,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnimation, {
          toValue: -10,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnimation, {
          toValue: 10,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnimation, {
          toValue: 0,
          duration: 50,
          useNativeDriver: true,
        }),
      ]).start();
      setPin('');
    }
  }, [error, shakeAnimation]);

  const handleChangeText = (text: string) => {
    const numericText = text.replace(/[^0-9]/g, '');
    if (numericText.length <= length) {
      setPin(numericText);
      if (numericText.length === length) {
        onComplete(numericText);
      }
    }
  };

  const handlePress = () => {
    inputRef.current?.focus();
  };

  const renderPinBoxes = () => {
    const boxes = [];
    for (let i = 0; i < length; i++) {
      const isFilled = i < pin.length;
      const isActive = i === pin.length && isFocused;

      boxes.push(
        <View
          key={i}
          style={[
            styles.pinBox,
            isActive && styles.pinBoxActive,
            error && styles.pinBoxError,
          ]}
        >
          {isFilled && <View style={styles.pinDot} />}
        </View>
      );
    }
    return boxes;
  };

  return (
    <Animated.View
      style={[
        styles.container,
        { transform: [{ translateX: shakeAnimation }] },
      ]}
    >
      <View style={styles.pinBoxContainer} onTouchEnd={handlePress}>
        {renderPinBoxes()}
      </View>
      <TextInput
        ref={inputRef}
        value={pin}
        onChangeText={handleChangeText}
        keyboardType="number-pad"
        maxLength={length}
        autoFocus={autoFocus}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={styles.hiddenInput}
        secureTextEntry
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  pinBoxContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  pinBox: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    borderColor: Colors.gray.medium,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pinBoxActive: {
    borderColor: Colors.primary,
    borderWidth: 2.5,
  },
  pinBoxError: {
    borderColor: Colors.error,
  },
  pinDot: {
    width: 16,
    height: 16,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primary,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
});
