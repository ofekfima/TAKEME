import { useEffect, useState } from 'react';
import { I18nManager } from 'react-native';
import { DMSans_400Regular, DMSans_600SemiBold, useFonts } from '@expo-google-fonts/dm-sans';

import LoadingScreen from './src/components/LoadingScreen';
import AppNavigator from './src/navigation/AppNavigator';
import i18n from './src/i18n/config';
import { isRTLLanguage, loadStoredLanguage, syncWebDocumentDirection } from './src/i18n/language';

export default function App() {
  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_600SemiBold,
  });
  const [languageReady, setLanguageReady] = useState(false);

  useEffect(() => {
    (async () => {
      const lang = await loadStoredLanguage();
      const rtl = isRTLLanguage(lang);
      if (I18nManager.isRTL !== rtl) {
        I18nManager.allowRTL(rtl);
        I18nManager.forceRTL(rtl);
      }
      syncWebDocumentDirection(lang, rtl);
      await i18n.changeLanguage(lang);
      setLanguageReady(true);
    })();
  }, []);

  if (!fontsLoaded || !languageReady) {
    return <LoadingScreen />;
  }

  return <AppNavigator />;
}
