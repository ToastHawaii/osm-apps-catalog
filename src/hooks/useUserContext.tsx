import { languageCodeToDisplay } from "@app/ui/lib/language";
import { getUserRegionInfo } from "@lib/utils/getUserRegion";

export interface UserContext {
  region: ReturnType<typeof getUserRegionInfo> | undefined;
  languages: string[];
}

export function useUserContext() {
  const userRegion = getUserRegionInfo();

  const userLangs = navigator.languages.map((l) => languageCodeToDisplay(l));

  return {
    region: userRegion,
    languages: userLangs,
  };
}
