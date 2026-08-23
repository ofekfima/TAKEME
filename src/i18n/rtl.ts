import { useTranslation } from 'react-i18next';

/**
 * react-native-web's I18nManager is a hardcoded no-op stub (forceRTL/
 * allowRTL do nothing, getConstants() always reports isRTL: false), so it
 * can't be trusted as a source of truth on web. Native RN's I18nManager
 * works correctly, but to keep behavior identical and verifiable across
 * platforms, everything in this app derives "is RTL" from the app's own
 * i18next language instead.
 */
export function useIsRTL() {
  const { i18n } = useTranslation();
  return i18n.language === 'he';
}

/**
 * Resolves a logical edge offset to a physical left/right style object at
 * render time, since RN's built-in `start`/`end` style keys are resolved
 * against I18nManager.isRTL, which react-native-web never sets.
 */
export function edgeStyle(isRTL: boolean, edge: 'start' | 'end', offset: number) {
  const physicalSide = edge === 'start' ? (isRTL ? 'right' : 'left') : isRTL ? 'left' : 'right';
  return { [physicalSide]: offset };
}
