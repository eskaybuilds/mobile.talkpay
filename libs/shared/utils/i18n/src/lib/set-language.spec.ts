import { i18n } from './i18n';
import { setLanguage } from './set-language';
import { useTranslation } from './use-translation';

const mockGetLocales = jest.fn();

jest.mock('expo-localization', () => ({
  getLocales: () => mockGetLocales(),
}));

const translations = {
  en: { APP: { HOME: { TITLE: 'Home', GREETING: 'Hello, {{name}}' } } },
  fr: { APP: { HOME: { TITLE: 'Accueil' } } },
};

describe('setLanguage', () => {
  it('follows the device language when it has a table', () => {
    mockGetLocales.mockReturnValue([{ languageCode: 'fr' }]);
    setLanguage(translations, 'en')();
    expect(i18n.locale).toBe('fr');
  });

  it('falls back to the default when the device language has no table', () => {
    mockGetLocales.mockReturnValue([{ languageCode: 'yo' }]);
    setLanguage(translations, 'en')();
    expect(i18n.locale).toBe('en');
  });

  it('falls back to the default when the device reports no locale', () => {
    mockGetLocales.mockReturnValue([]);
    setLanguage(translations, 'en')();
    expect(i18n.locale).toBe('en');
  });

  it('lets an explicit language win over the device', () => {
    mockGetLocales.mockReturnValue([{ languageCode: 'fr' }]);
    setLanguage(translations, 'en')('en');
    expect(i18n.locale).toBe('en');
  });

  it('fills a key missing from the active table from the default one', () => {
    setLanguage(translations, 'en')('fr');
    expect(i18n.t('APP.HOME.GREETING', { name: 'Ada' })).toBe('Hello, Ada');
  });
});

describe('useTranslation', () => {
  beforeEach(() => setLanguage(translations, 'en')('en'));

  it('resolves a leaf key under the bound namespace', () => {
    expect(useTranslation('APP.HOME')('TITLE')).toBe('Home');
  });

  it('interpolates {{var}} placeholders', () => {
    expect(useTranslation('APP.HOME')('GREETING', { name: 'Ada' })).toBe('Hello, Ada');
  });
});
