import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'net.xelektapaul.app',
  appName: 'xelektapaul.net',
  webDir: 'www',
  server: {
    url: 'https://di106mky3jv6h.cloudfront.net/',
    cleartext: false
  },
  backgroundColor: '#0b0b10',
  android: {
    allowMixedContent: false
  },
  ios: {
    contentInset: 'automatic'
  }
};

export default config;
