import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'prisci.ex',
  appName: 'prisci-ex',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;
