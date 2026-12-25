import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'ge.rachasky.app',
  appName: 'Racha Sky',
  webDir: '.',
  bundledWebRuntime: false,
  server: { androidScheme: 'https' }
};
export default config;
