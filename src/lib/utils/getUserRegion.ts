import latest from "moment-timezone/data/meta/latest.json";

export interface UserRegionInfo {
  region: string;
  countryCode: string;
}

export function getUserRegionInfo(): UserRegionInfo | undefined {
  if (typeof Intl === "undefined") {
    return undefined;
  }

  const timeZoneCityToCountry: Record<string, UserRegionInfo> = {};

  Object.keys(latest.zones).forEach((zone) => {
    const zoneSplitted = zone.split("/");
    const city = zoneSplitted[zoneSplitted.length - 1];
    const countryCode = (
      latest.zones as Record<string, { countries: string[] }>
    )[zone].countries[0];
    const country = (latest.countries as Record<string, { name: string }>)[
      countryCode
    ];
    if (!country) return;
    timeZoneCityToCountry[city] = {
      region: [...zoneSplitted.slice(0, -1), country.name]
        .join(", ")
        .replaceAll("_", " "),
      countryCode,
    };
  });

  const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const tzArr = userTimeZone.split("/");
  const userCity = tzArr[tzArr.length - 1];
  return timeZoneCityToCountry[userCity];
}

export function getUserRegion() {
  return getUserRegionInfo()?.region;
}
