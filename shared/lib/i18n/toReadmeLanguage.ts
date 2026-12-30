export function toReadmeLanguage(lang: string) {
  lang = lang.toLowerCase();

  if (lang === "no") {
    return "nb_NO";
  } else if (lang === "zh-hans") {
    return "zh_Hans";
  } else if (lang === "zh-hant") {
    return "zh_Hant";
  } else if (lang === "yue-hant") {
    return "yue_Hant";
  }
  return lang;
}
