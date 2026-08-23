import AsyncStorage from '@react-native-async-storage/async-storage';
import { DevSettings, I18nManager, Platform } from 'react-native';

import i18n, { LANGUAGE_STORAGE_KEY, RTL_LANGUAGES } from './config';
import type { AppLanguage } from './config';

export function isRTLLanguage(lang: AppLanguage) {
  return RTL_LANGUAGES.includes(lang);
}

export async function loadStoredLanguage(): Promise<AppLanguage> {
  try {
    const stored = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === 'en' || stored === 'he') return stored;
  } catch {
    // ignore, fall back to default
  }
  return 'en';
}

export function syncWebDocumentDirection(lang: AppLanguage, rtl: boolean) {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;
  document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
}

/**
 * Applies a language: persists it, updates i18next, and syncs I18nManager's
 * RTL flag. Returns true when the RTL direction actually changed, meaning
 * the JS bundle needs a reload for native layout to pick it up.
 *
 * react-native-web mirrors row/start/end layout via real CSS logical
 * properties driven by the DOM's `dir` attribute, which I18nManager does
 * not set on its own — so on web we set it explicitly here.
 */
export async function applyLanguage(lang: AppLanguage): Promise<boolean> {
  const rtl = isRTLLanguage(lang);

  try {
    await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // ignore persistence failure, still apply for this session
  }

  await i18n.changeLanguage(lang);
  syncWebDocumentDirection(lang, rtl);

  if (I18nManager.isRTL !== rtl) {
    I18nManager.allowRTL(rtl);
    I18nManager.forceRTL(rtl);
    return true;
  }
  return false;
}

export function reloadApp() {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') window.location.reload();
    return;
  }
  try {
    DevSettings.reload();
  } catch {
    // no-op: in a production build without dev settings, the new RTL
    // direction takes effect the next time the app is fully restarted.
  }
}
