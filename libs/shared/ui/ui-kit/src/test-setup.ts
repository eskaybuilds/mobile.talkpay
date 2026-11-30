// Expo's winter runtime installs lazy globals whose getters `require` on first read. Jest rejects that
// once the test scope has closed, so the modules they load are mocked here. SDK 58 loads from build/.
jest.mock('expo/build/winter/ImportMetaRegistry', () => ({
  ImportMetaRegistry: {
    get url() {
      return null;
    },
  },
}));
jest.mock('@ungap/structured-clone', () => ({
  __esModule: true,
  default: <T>(value: T): T => JSON.parse(JSON.stringify(value)),
}));

// Unistyles' native core can't load in Jest. Its mock registers whatever themes the styles lib configures.
import 'react-native-unistyles/mocks';
import '@talkpay/shared/ui/styles';
import { setLanguage } from '@talkpay/shared/utils/i18n';

// expo-localization's native module can't load in Jest; tests pin English and render through the real tables.
jest.mock('expo-localization', () => ({ getLocales: () => [{ languageCode: 'en' }] }));
setLanguage({ en: { ...require('i18n/talkpay/app/en.json'), ...require('i18n/talkpay/shared/en.json') } }, 'en')('en');
