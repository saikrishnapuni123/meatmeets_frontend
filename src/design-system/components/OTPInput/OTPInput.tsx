import React, { useRef, useEffect, useState } from 'react';
import { View, TextInput, StyleSheet, Animated } from 'react-native';
import { palette } from '../../tokens/colors';
import { borderRadius } from '../../tokens/shape';
import { fontFamily } from '../../tokens/typography';

export interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (otp: string) => void;
  onComplete?: (otp: string) => void;
  isError?: boolean;
  autoFocus?: boolean;
}

export const OTPInput: React.FC<OTPInputProps> = ({
  length = 6,
  value,
  onChange,
  onComplete,
  isError = false,
  autoFocus = true,
}) => {
  const [digits, setDigits] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const shakeOffset = useRef(new Animated.Value(0)).current;

  // Sync internal digits state when prop value changes (e.g. cleared on error)
  useEffect(() => {
    const valDigits = value.split('');
    const newDigits = Array(length)
      .fill('')
      .map((_, i) => valDigits[i] || '');
    setDigits(newDigits);
  }, [value, length]);

  // Shake animation trigger
  useEffect(() => {
    if (isError) {
      Animated.sequence([
        Animated.timing(shakeOffset, { toValue: 10, duration: 80, useNativeDriver: true }),
        Animated.timing(shakeOffset, { toValue: -10, duration: 80, useNativeDriver: true }),
        Animated.timing(shakeOffset, { toValue: 8, duration: 80, useNativeDriver: true }),
        Animated.timing(shakeOffset, { toValue: -8, duration: 80, useNativeDriver: true }),
        Animated.timing(shakeOffset, { toValue: 5, duration: 80, useNativeDriver: true }),
        Animated.timing(shakeOffset, { toValue: 0, duration: 80, useNativeDriver: true }),
      ]).start();
    }
  }, [isError, shakeOffset]);

  // Autofocus first input on mount
  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 200);
    }
  }, [autoFocus]);

  const handleChangeText = (text: string, index: number) => {
    const cleanText = text.replace(/[^0-9]/g, '');
    if (!cleanText) return;

    const newDigits = [...digits];
    newDigits[index] = cleanText.substring(cleanText.length - 1);
    const otpValue = newDigits.join('');

    setDigits(newDigits);
    onChange(otpValue);

    // Auto-advance
    if (index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-complete
    if (otpValue.length === length && onComplete) {
      onComplete(otpValue);
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace') {
      const newDigits = [...digits];
      if (newDigits[index] === '' && index > 0) {
        newDigits[index - 1] = '';
        setDigits(newDigits);
        onChange(newDigits.join(''));
        inputRefs.current[index - 1]?.focus();
      } else {
        newDigits[index] = '';
        setDigits(newDigits);
        onChange(newDigits.join(''));
      }
    }
  };

  return (
    <Animated.View style={[styles.container, { transform: [{ translateX: shakeOffset }] }]}>
      {Array(length)
        .fill(0)
        .map((_, i) => (
          <TextInput
            key={i}
            ref={(ref) => {
              inputRefs.current[i] = ref;
            }}
            accessibilityLabel={`OTP digit ${i + 1}`}
            style={[
              styles.inputBox,
              {
                borderColor: isError
                  ? palette.error500
                  : digits[i]
                  ? palette.brand500
                  : palette.neutral300,
                backgroundColor: isError ? palette.error100 : palette.white,
              },
            ]}
            keyboardType="number-pad"
            maxLength={1}
            value={digits[i]}
            onChangeText={(text) => handleChangeText(text, i)}
            onKeyPress={(e) => handleKeyPress(e, i)}
            selectTextOnFocus
            textAlign="center"
          />
        ))}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  inputBox: {
    width: 46,
    height: 54,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    fontSize: 22,
    fontFamily: fontFamily.bold,
    color: palette.neutral900,
    elevation: 2,
    shadowColor: '#1C1410',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
});
