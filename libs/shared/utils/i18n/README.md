# shared/utils/i18n

The app's i18n adapter. It wraps [i18n-js](https://github.com/fnando/i18n-js) and
`expo-localization`, so every call site imports from one place:

```ts
import { i18n, setLanguage, useTranslation } from '@talkpay/shared/utils/i18n';
```

It has three exports:

- **`i18n`**: the single `I18n` instance. Use it outside components, for example in
  Zod messages and services.
- **`useTranslation(basePath)`**: returns a translator bound to a namespace, so
  components pass only the leaf key: `useTranslation('APP.HEALTH')('TITLE')`.
- **`setLanguage(translations, defaultLanguage)`**: registers the translation
  tables and returns a hook that activates a locale. `apps/talkpay/app/_layout.tsx`
  calls it at module scope with static `require`s of the JSON under `i18n/talkpay/`.

Ported from braiding-palace's `shared/utils/i18n`.

## Where copy lives

| File                          | Namespace  | For                                                           |
| ----------------------------- | ---------- | ------------------------------------------------------------- |
| `i18n/talkpay/app/en.json`    | `APP.*`    | Copy rendered by the app and its feature libs                 |
| `i18n/talkpay/shared/en.json` | `SHARED.*` | Copy rendered from `libs/shared/**` (ui-kit, shared services) |

Only these two files are bundled, because the root layout `require`s exactly these two.
A key added anywhere else fails silently: i18n-js renders a miss as
`[missing "en.<KEY>" translation]` inside the UI. Nothing in `tsc` or eslint checks keys.
The specs that assert on rendered English text are what catch it.

## Rules

- **Never call `i18n.t` at module scope.** Modules evaluate before `setLanguage`
  runs, so the call resolves against an empty table. Put it inside a function or a getter.
- **Copy under `libs/shared` goes in `SHARED.*`.** This keeps shared libs free of app copy,
  so a second app only has to supply its own `APP.*` file.
- **Keep it `type:utils`, with npm dependencies only.** Every layer of the app translates,
  so a dependency here would become a dependency everywhere.
- **Copy comes from the approved design**, verbatim. A new string needs a design source.

## Tests

Jest can't load `expo-localization`'s native module, so each consuming test setup mocks it.
It then registers the same two tables and activates `en`. See `apps/talkpay/test-setup.ts`.

Run `nx test shared/utils/i18n` to execute this lib's own spec.
