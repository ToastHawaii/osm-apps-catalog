import latest from "moment-timezone/data/meta/latest.json";

/**
 * Contains information about the user's geographical region.
 */
export interface UserRegionInfo {
  /**
   * Fullname of the region or country.
   * @example "Europe, Switzerland"
   */
  fullName: string;
  /**
   * Name of the country
   * @example "Switzerland"
   */

  countryName: string;
  /**
   * ISO country code
   * @example "CH"
   */
  countryCode: string;
}

/**
 * A lookup table that maps city names from time zones
 * to their corresponding country and region information.
 * @example
 * "Zurich" -> {
 *   fullName: "Europe, Switzerland",
 *   countryName: "Switzerland",
 *   countryCode: "CH"
 * }
 */
const timeZoneCityToCountry: Record<string, UserRegionInfo> = {};

// Iterate through all time zones included in the Moment Timezone metadata.
Object.keys(latest.zones).forEach((zone) => {
  // Time zones usually follow the format "Continent/City",
  // for example, "Europe/Zurich".
  const zoneSplitted = zone.split("/");

  // Use the last part of the time zone name as the city name.
  const city = zoneSplitted[zoneSplitted.length - 1];

  // Read the ISO country code from the metadata of the respective time zone.
  // If multiple countries are associated with it, use the first one.
  const countryCode =
    latest.zones[zone as keyof typeof latest.zones].countries[0];

  // Retrieve the full country name using the country code.
  const country = (latest.countries as Record<string, { name: string }>)[
    countryCode
  ];

  // Skip this entry if no country information is available.
  if (!country) return;

  // Replace underscores with spaces to improve readability.
  const fullName = [...zoneSplitted.slice(0, -1), country.name]
    .join(", ")
    .replaceAll("_", " ");
  timeZoneCityToCountry[city] = {
    fullName,
    countryName: country.name,
    countryCode,
  };
});

/**
 * Determines the user's geographical region and country code
 * based on the browser's locally configured time zone.
 *
 * @returns Information about the user's region or undefined
 *          if no mapping can be found.
 */
export function getUserRegionInfo() {
  // Check whether the Intl API is available.
  // This API is used to determine the local time zone.
  if (!Intl) {
    return undefined;
  }

  // Determine the user's local time zone as detected by the browser.
  // Example: "Europe/Zurich".
  const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const tzArr = userTimeZone.split("/");
  // Use the last part as the city name.
  // Example: "Europe/Zurich" -> "Zurich".
  const userCity = tzArr[tzArr.length - 1];

  return timeZoneCityToCountry[userCity];
}
