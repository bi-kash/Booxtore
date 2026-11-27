export function normalizeCountryCode(value) {
  if (typeof value !== "string") return ""
  const countryCode = value.trim().toUpperCase()
  return /^[A-Z]{2}$/.test(countryCode) && countryCode !== "XX"
    ? countryCode
    : ""
}

export function getCountryCodeFromHeaders(headers = {}) {
  const candidates = [
    headers["x-vercel-ip-country"],
    headers["cf-ipcountry"],
    headers["cloudfront-viewer-country"],
    headers["x-country-code"],
  ]

  for (const candidate of candidates) {
    const countryCode = normalizeCountryCode(candidate)
    if (countryCode) return countryCode
  }

  return ""
}
