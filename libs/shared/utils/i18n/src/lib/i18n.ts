import { I18n } from 'i18n-js';

/**
 * The app's single {@link I18n} instance.
 *
 * Import this anywhere translation is needed outside a component — form schemas,
 * services, entity display getters. Inside a component prefer `useTranslation`,
 * which binds a namespace so keys stay short.
 *
 * Call `i18n.t` **inside** a function or getter, never at module scope: modules
 * evaluate before `setLanguage` runs, so a top-level call resolves against an
 * empty translation table and caches the miss.
 */
export const i18n = new I18n();
