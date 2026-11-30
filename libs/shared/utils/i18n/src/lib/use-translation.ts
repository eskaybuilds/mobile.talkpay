import { TranslateOptions } from 'i18n-js';
import { i18n } from './i18n';

/**
 * Binds a translation namespace so call sites pass only the leaf key.
 *
 * ```ts
 * const t = useTranslation('APP.ACCOUNT.SIGN_IN_FORM');
 * t('BUTTON_CONTINUE');
 * t('TEXT_GREETING', { name });
 * ```
 *
 * Interpolation placeholders are `{{var}}` (or `%{var}`), passed as the second argument.
 */
export function useTranslation(basePath: string): (key: string, options?: TranslateOptions) => string {
  return (key: string, options?: TranslateOptions): string => i18n.t(`${basePath}.${key}`, options);
}
