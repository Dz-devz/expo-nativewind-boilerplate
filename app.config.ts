import { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'field-mobile',
  slug: 'field-mobile',
  version: '0.1.0',
  scheme: 'fieldmobile',
  orientation: 'portrait',
  icon: './src/assets/icon.png',
  userInterfaceStyle: 'automatic',

  android: {
    package: 'com.dz.dev.fieldmobile',
    softwareKeyboardLayoutMode: 'resize',
  },

  ios: {
    bundleIdentifier: 'com.dz.dev.fieldmobile',
    supportsTablet: false,
    infoPlist: {
      NSAppTransportSecurity: {
        NSAllowsArbitraryLoads: true, // allows http requests
      },
      ITSAppUsesNonExemptEncryption: false, // prevents encryption warning
    },
    // googleServicesFile: './GoogleService-Info.plist',
  },

  plugins: [
    [
      'expo-build-properties',
      {
        android: {
          minSdkVersion: 30,
          usesCleartextTraffic: true,
        },
        ios: { deploymentTarget: '15.2' },
      },
    ],
  ],

  assetBundlePatterns: ['**/*'],
};

export default config;
