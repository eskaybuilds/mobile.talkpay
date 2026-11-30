import { QueryProvider } from '@talkpay/shared/data-access/query';
import { setLanguage } from '@talkpay/shared/utils/i18n';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useUnistyles } from 'react-native-unistyles';

const translations = {
  en: {
    ...require('i18n/talkpay/app/en.json'),
    ...require('i18n/talkpay/shared/en.json'),
  },
};
const useLanguage = setLanguage(translations, 'en');

export default function RootLayout() {
  useLanguage('en');
  const { theme } = useUnistyles();

  return (
    <QueryProvider>
      <StatusBar style={theme.statusBarStyle} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.background } }} />
    </QueryProvider>
  );
}
