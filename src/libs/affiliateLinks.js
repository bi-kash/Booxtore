const DEFAULT_BOOKSHOP_AFFILIATE_ID = "121771"

export function extractArticleIsbn(value) {
  if (!value) return null

  if (Array.isArray(value)) {
    for (const item of value) {
      const isbn = extractArticleIsbn(item)
      if (isbn) return isbn
    }
    return null
  }

  if (typeof value === "object") {
    for (const key of ["isbn", "isbn_number"]) {
      if (value[key]) {
        const isbn = extractArticleIsbn(value[key])
        if (isbn) return isbn
      }
    }

    for (const nestedValue of Object.values(value)) {
      const isbn = extractArticleIsbn(nestedValue)
      if (isbn) return isbn
    }
    return null
  }

  const rawValue = String(value).trim()
  if (!rawValue) return null

  const normalizedDigits = rawValue.replace(/[^0-9Xx]/g, "").toUpperCase()
  if (normalizedDigits.length === 10 || normalizedDigits.length === 13) {
    return normalizedDigits
  }

  const isbnKeywordMatch = rawValue.match(/isbn(?:[_\s-]?number)?/i)
  if (!isbnKeywordMatch) return null

  const trailingDigits = rawValue
    .slice(isbnKeywordMatch.index + isbnKeywordMatch[0].length)
    .replace(/[^0-9Xx]/g, "")
    .toUpperCase()

  return trailingDigits.length === 10 || trailingDigits.length === 13
    ? trailingDigits
    : null
}

export function extractArticleAsin(value) {
  if (!value) return null

  if (Array.isArray(value)) {
    for (const item of value) {
      const asin = extractArticleAsin(item)
      if (asin) return asin
    }
    return null
  }

  if (typeof value === "object") {
    for (const key of ["asin", "asin_number"]) {
      if (value[key]) {
        const asin = extractArticleAsin(value[key])
        if (asin) return asin
      }
    }

    for (const nestedValue of Object.values(value)) {
      const asin = extractArticleAsin(nestedValue)
      if (asin) return asin
    }
    return null
  }

  const rawValue = String(value).trim()
  const asinLabelMatch = rawValue.match(
    /asin(?:[_\s-]?number)?\s*[:=]?\s*([A-Z0-9]{10})/i
  )
  if (asinLabelMatch) return asinLabelMatch[1].toUpperCase()

  const normalized = rawValue.replace(/[^A-Z0-9]/gi, "").toUpperCase()
  return /^[A-Z0-9]{10}$/.test(normalized) ? normalized : null
}

export function buildBookshopUrl(isbn) {
  if (!isbn) return null

  const normalizedIsbn = String(isbn)
    .replace(/[^0-9Xx]/g, "")
    .toUpperCase()
  if (normalizedIsbn.length !== 10 && normalizedIsbn.length !== 13) {
    return null
  }

  const affiliateId =
    process.env.NEXT_PUBLIC_BOOKSHOP_AFFILIATE_ID ||
    process.env.BOOKSHOP_AFFILIATE_ID ||
    DEFAULT_BOOKSHOP_AFFILIATE_ID
  return `https://bookshop.org/a/${affiliateId}/${normalizedIsbn}`
}

function isbn13ToIsbn10(isbn) {
  const normalized = String(isbn || "")
    .replace(/[^0-9Xx]/g, "")
    .toUpperCase()

  if (normalized.length === 10) return normalized
  if (normalized.length !== 13 || !normalized.startsWith("978")) return null

  const body = normalized.slice(3, 12)
  const weightedSum = [...body].reduce(
    (sum, digit, index) => sum + Number(digit) * (10 - index),
    0
  )
  const checkValue = (11 - (weightedSum % 11)) % 11
  const checkDigit = checkValue === 10 ? "X" : String(checkValue)
  return `${body}${checkDigit}`
}

function normalizeAsin(value) {
  const normalized = String(value || "")
    .replace(/[^A-Z0-9]/gi, "")
    .toUpperCase()
  return /^[A-Z0-9]{10}$/.test(normalized) ? normalized : null
}

export function buildAmazonUrl(asinOrIsbn, fallbackIsbn) {
  const associateId =
    process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_ID ||
    process.env.AMAZON_ASSOCIATE_ID ||
    ""
  const normalizedAsin = normalizeAsin(asinOrIsbn)
  const fallback = fallbackIsbn || asinOrIsbn
  const isbn10 = normalizedAsin ? null : isbn13ToIsbn10(fallback)
  const identifier = normalizedAsin || isbn10

  if (!identifier) return null

  const url = new URL(`https://www.amazon.com/dp/${identifier}`)
  if (associateId) url.searchParams.set("tag", associateId)
  return url.toString()
}

export function normalizeCountryCode(value) {
  if (typeof value !== "string") return ""
  const countryCode = value.trim().toUpperCase()
  return /^[A-Z]{2}$/.test(countryCode) && countryCode !== "XX"
    ? countryCode
    : ""
}

export function getAffiliateCountryCode(headers = {}) {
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
