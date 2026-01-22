// Environment Configuration
// This file provides environment-specific configuration

import {Platform} from 'react-native';

type Environment = 'development' | 'staging' | 'production';

interface EnvConfig {
  API_URL: string;
  ENV: Environment;
  DEBUG: boolean;
}

// Detect environment based on __DEV__ flag and build configuration
const getEnvironment = (): Environment => {
  if (__DEV__) {
    return 'development';
  }
  // In production builds, you can use BuildConfig on Android
  // or Info.plist configuration on iOS
  return 'production';
};

const envConfigs: Record<Environment, EnvConfig> = {
  development: {
    API_URL: 'http://localhost:3000/api',
    ENV: 'development',
    DEBUG: true,
  },
  staging: {
    API_URL: 'https://staging-api.yourapp.com',
    ENV: 'staging',
    DEBUG: false,
  },
  production: {
    API_URL: 'https://api.yourapp.com',
    ENV: 'production',
    DEBUG: false,
  },
};

export const ENV = getEnvironment();
export const Config: EnvConfig = envConfigs[ENV];

// Platform-specific API URL override for Android emulator
export const getApiUrl = (): string => {
  if (__DEV__ && Platform.OS === 'android') {
    // Android emulator uses 10.0.2.2 to access host machine's localhost
    return 'http://10.0.2.2:3000/api';
  }
  return Config.API_URL;
};
