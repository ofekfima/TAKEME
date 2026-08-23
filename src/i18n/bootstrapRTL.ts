import { I18nManager, Platform } from 'react-native';

/**
 * Must run synchronously, before any screen module is imported/evaluated.
 *
 * react-native-web resolves `start`/`end` (and other RTL-aware) style
 * properties into fixed physical CSS values inside StyleSheet.create(),
 * which runs at module-import time for every screen. If I18nManager.isRTL
 * is only set later (e.g. in a React effect), every screen's styles have
 * already baked in the wrong direction. So this tiny, dependency-free
 * module is imported first in index.ts, and reads the persisted language
 * straight out of localStorage (bypassing the async AsyncStorage API,
 * which can't be awaited synchronously here) to set the RTL flag and the
 * document's dir attribute before the rest of the app's modules load.
 *
 * Keep this file free of heavier imports (i18next, screens, etc.) so it
 * stays fast and side-effect-free beyond this one job.
 */
const LANGUAGE_STORAGE_KEY = 'takeme.language';
const RTL_LANGUAGES = ['he'];

if (Platform.OS === 'web' && typeof window !== 'undefined') {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    const lang = stored === 'he' ? 'he' : 'en';
    const rtl = RTL_LANGUAGES.includes(lang);

    if (I18nManager.isRTL !== rtl) {
      I18nManager.allowRTL(rtl);
      I18nManager.forceRTL(rtl);
    }

    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  } catch {
    // ignore, App.tsx's own bootstrap effect will still correct things
  }
}
