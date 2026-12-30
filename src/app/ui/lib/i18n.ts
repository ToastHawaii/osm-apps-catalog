import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "../locales/en.json";
import ar from "../locales/ar.json";
import bg from "../locales/bg.json";
import cs from "../locales/cs.json";
import da from "../locales/da.json";
import de from "../locales/de.json";
import el from "../locales/el.json";
import es from "../locales/es.json";
import et from "../locales/et.json";
import fr from "../locales/fr.json";
import hu from "../locales/hu.json";
import id from "../locales/id.json";
import it from "../locales/it.json";
import ja from "../locales/ja.json";
import ko from "../locales/ko.json";
import lv from "../locales/lv.json";
import nb_NO from "../locales/nb_NO.json";
import nl from "../locales/nl.json";
import pl from "../locales/pl.json";
import pt from "../locales/pt.json";
import ru from "../locales/ru.json";
import sv from "../locales/sv.json";
import ta from "../locales/ta.json";
import th from "../locales/th.json";
import tr from "../locales/tr.json";
import uk from "../locales/uk.json";
import zh_Hans from "../locales/zh_Hans.json";
import zh_Hant from "../locales/zh_Hant.json";
import yue_Hant from "../locales/yue-Hant.json";

// do not forget to update templateData.json
import templateEn from "../locales/wiki-software-template/en.json";
import templateAr from "../locales/wiki-software-template/ar.json";
import templateBg from "../locales/wiki-software-template/bg.json";
import templateCs from "../locales/wiki-software-template/cs.json";
import templateDa from "../locales/wiki-software-template/da.json";
import templateDe from "../locales/wiki-software-template/de.json";
import templateEl from "../locales/wiki-software-template/el.json";
import templateEs from "../locales/wiki-software-template/es.json";
import templateEt from "../locales/wiki-software-template/et.json";
import templateFr from "../locales/wiki-software-template/fr.json";
import templateHu from "../locales/wiki-software-template/hu.json";
import templateId from "../locales/wiki-software-template/id.json";
import templateIt from "../locales/wiki-software-template/it.json";
import templateJa from "../locales/wiki-software-template/ja.json";
import templateKo from "../locales/wiki-software-template/ko.json";
import templateLv from "../locales/wiki-software-template/lv.json";
import templateNb_NO from "../locales/wiki-software-template/nb-NO.json";
import templateNl from "../locales/wiki-software-template/nl.json";
import templatePl from "../locales/wiki-software-template/pl.json";
import templatePt from "../locales/wiki-software-template/pt.json";
import templateRu from "../locales/wiki-software-template/ru.json";
import templateSv from "../locales/wiki-software-template/sv.json";
import templateTa from "../locales/wiki-software-template/ta.json";
import templateTh from "../locales/wiki-software-template/th.json";
import templateTr from "../locales/wiki-software-template/tr.json";
import templateUk from "../locales/wiki-software-template/uk.json";
import templateZh_Hans from "../locales/wiki-software-template/zh_Hans.json";
import templateZh_Hant from "../locales/wiki-software-template/zh-Hant.json";
import templateYue_Hant from "../locales/wiki-software-template/yue-Hant.json";

// use the languages the user has configured in the browser as the fallback hierarchic
const languages = navigator.languages.flatMap((lang) => {
  const base = lang.split("-")[0];
  return lang === base ? [lang] : [lang, base];
});
const fallbackLanguages = [...new Set([...languages, "en"])];

i18next
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    detection: {
      lookupQuerystring: "lang",
      convertDetectedLanguage: (lng) => {
        const l = lng.toLowerCase();

        // Normalize Chinese language tags detected by the browser to match
        // our Weblate translation language codes.
        const mappings: Record<string, string> = {
          // Traditional Chinese
          zh: "zh-hant",
          "zh-tw": "zh-hant",
          "zh-hk": "zh-hant",
          "zh-mo": "zh-hant",

          // Simplified Chinese
          "zh-cn": "zh-hans",
          "zh-sg": "zh-hans",

          // Cantonese
          yue: "yue-hant",
          "yue-hk": "yue-hant",
          "yue-mo": "yue-hant",
          "yue-tw": "yue-hant",
        };

        return mappings[l] ?? l;
      },
    },
    lowerCaseLng: true,
    fallbackLng: fallbackLanguages,
    resources: {
      en: { translation: { ...en, "app.props": templateEn } },
      ar: { translation: { ...ar, "app.props": templateAr } },
      bg: { translation: { ...bg, "app.props": templateBg } },
      cs: { translation: { ...cs, "app.props": templateCs } },
      da: { translation: { ...da, "app.props": templateDa } },
      de: { translation: { ...de, "app.props": templateDe } },
      el: { translation: { ...el, "app.props": templateEl } },
      es: { translation: { ...es, "app.props": templateEs } },
      et: { translation: { ...et, "app.props": templateEt } },
      fr: { translation: { ...fr, "app.props": templateFr } },
      hu: { translation: { ...hu, "app.props": templateHu } },
      id: { translation: { ...id, "app.props": templateId } },
      it: { translation: { ...it, "app.props": templateIt } },
      ja: { translation: { ...ja, "app.props": templateJa } },
      ko: { translation: { ...ko, "app.props": templateKo } },
      lv: { translation: { ...lv, "app.props": templateLv } },
      no: { translation: { ...nb_NO, "app.props": templateNb_NO } },
      nl: { translation: { ...nl, "app.props": templateNl } },
      pl: { translation: { ...pl, "app.props": templatePl } },
      pt: { translation: { ...pt, "app.props": templatePt } },
      ru: { translation: { ...ru, "app.props": templateRu } },
      sv: { translation: { ...sv, "app.props": templateSv } },
      ta: { translation: { ...ta, "app.props": templateTa } },
      th: { translation: { ...th, "app.props": templateTh } },
      tr: { translation: { ...tr, "app.props": templateTr } },
      uk: { translation: { ...uk, "app.props": templateUk } },
      "zh-hant": { translation: { ...zh_Hant, "app.props": templateZh_Hant } },
      "zh-hans": { translation: { ...zh_Hans, "app.props": templateZh_Hans } },
      "yue-hant": {
        translation: { ...yue_Hant, "app.props": templateYue_Hant },
      },
    },
  });

// convertToJson();
// convertFromJson();
