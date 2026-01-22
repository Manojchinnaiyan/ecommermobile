import {useEffect, useState} from 'react';
import {Keyboard, KeyboardEvent} from 'react-native';

interface KeyboardInfo {
  keyboardHeight: number;
  isKeyboardVisible: boolean;
}

export function useKeyboard(): KeyboardInfo {
  const [keyboardInfo, setKeyboardInfo] = useState<KeyboardInfo>({
    keyboardHeight: 0,
    isKeyboardVisible: false,
  });

  useEffect(() => {
    const showSubscription = Keyboard.addListener(
      'keyboardDidShow',
      (event: KeyboardEvent) => {
        setKeyboardInfo({
          keyboardHeight: event.endCoordinates.height,
          isKeyboardVisible: true,
        });
      },
    );

    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardInfo({
        keyboardHeight: 0,
        isKeyboardVisible: false,
      });
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  return keyboardInfo;
}
