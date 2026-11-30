import * as Localization from 'expo-localization';
import { i18n } from './i18n';

function getDeviceLanguage(): string {
  return Localization.getLocales()[0]?.languageCode ?? '';
}

/**
 * Registers the translation tables once and returns a hook that activates a language.
 *
 * Call it at module scope in an app's root layout (the tables are static `require`s
 * of the JSON under `i18n/`), then call the returned hook from the root component.
 *
 * @param translations Translation tables keyed by language code.
 * @param defaultLanguage Language used when the requested one has no table.
 * @returns A hook that sets the active locale; with no argument it follows the device.
 */
export function setLanguage<T extends (typeof i18n)['translations']>(
  translations: T,
  defaultLanguage: keyof T & string,
): (language?: keyof T & string) => void {
  i18n.translations = translations;

  return (language: keyof T & string = getDeviceLanguage()): void => {
    i18n.locale = language in i18n.translations ? language : defaultLanguage;
    i18n.enableFallback = true;
  };
}
