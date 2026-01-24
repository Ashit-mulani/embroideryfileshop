import { UAParser } from "ua-parser-js";

// Separate function to get currency from IP


export const getDeviceInfo = async () => {
  const parser = new UAParser();
  const result = parser.getResult();

  const ipRes = await fetch("https://api64.ipify.org?format=json");
  const ipData = await ipRes.json();

  const locationRes = await fetch(`https://ipapi.co/${ipData.ip}/json/`);
  const locationData = await locationRes.json();


  return {
    deviceType: result.device.type || "Desktop",
    os: result.os.name
      ? result.os.version
        ? `${result.os.name} ${result.os.version}`.trim()
        : result.os.name
      : "Unknown",
    browser: result.browser.name
      ? result.browser.version
        ? `${result.browser.name} ${result.browser.version}`.trim()
        : result.browser.name
      : "Unknown",
    ipAddress: ipData.ip || "Unknown",
    location: {
      city: locationData?.city,
      state: locationData?.region,
      country: locationData?.country_name,
      countryCapital: locationData?.country_capital,
      currency: locationData?.currency,
    },
    lastLogin: new Date(),
  };
};

export function isDeviceMatch(existing: any, incoming: any) {
  if (!existing || !incoming) return false;
  return (
    existing.ipAddress === incoming.ipAddress &&
    existing.deviceType === incoming.deviceType &&
    existing.location?.country === incoming.location?.country
  );
}

export const getCurrencyByIp = async () => {
  try {
    const ipRes = await fetch("https://api64.ipify.org?format=json");
    const ipData = await ipRes.json();
    const locationRes = await fetch(`https://ipapi.co/${ipData.ip}/json/`);
    const locationData = await locationRes.json();
    return locationData?.currency || "Unknown";
  } catch (error) {
    return "Unknown";
  }
};