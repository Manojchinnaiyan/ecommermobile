// Responsive scaling utilities using react-native-size-matters

import {scale, verticalScale, moderateScale} from 'react-native-size-matters';
import {Dimensions, Platform, StatusBar} from 'react-native';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

// Base dimensions (iPhone 11 Pro)
const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;

// Scale functions
export const s = scale;
export const vs = verticalScale;
export const ms = moderateScale;

// Custom scale with factor
export const msc = (size: number, factor = 0.5) => moderateScale(size, factor);

// Width percentage
export const wp = (percentage: number): number => {
  return (percentage * SCREEN_WIDTH) / 100;
};

// Height percentage
export const hp = (percentage: number): number => {
  return (percentage * SCREEN_HEIGHT) / 100;
};

// Font scaling
export const fs = (size: number): number => {
  const scaleFactor = SCREEN_WIDTH / BASE_WIDTH;
  const newSize = size * scaleFactor;
  return Math.round(newSize);
};

// Check if device is small
export const isSmallDevice = SCREEN_WIDTH < 375;
export const isMediumDevice = SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 414;
export const isLargeDevice = SCREEN_WIDTH >= 414;

// Status bar height
export const STATUS_BAR_HEIGHT =
  Platform.OS === 'ios' ? 44 : StatusBar.currentHeight || 24;

// Navigation header height
export const HEADER_HEIGHT = Platform.OS === 'ios' ? 44 : 56;

// Bottom tab bar height
export const TAB_BAR_HEIGHT = Platform.OS === 'ios' ? 83 : 60;

// Screen dimensions
export {SCREEN_WIDTH, SCREEN_HEIGHT};
