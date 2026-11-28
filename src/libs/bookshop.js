const DEFAULT_BOOKSHOP_AFFILIATE_ID = "121771"

export function getBookshopAffiliateId() {
  return (
    process.env.NEXT_PUBLIC_BOOKSHOP_AFFILIATE_ID ||
    process.env.BOOKSHOP_AFFILIATE_ID ||
    DEFAULT_BOOKSHOP_AFFILIATE_ID
  )
}

export function buildBookshopUrl(isbn) {
  if (!isbn) return null

  const normalizedIsbn = String(isbn)
    .replace(/[^0-9Xx]/g, "")
    .toUpperCase()

  if (normalizedIsbn.length !== 10 && normalizedIsbn.length !== 13) {
    return null
  }

  const affiliateId = getBookshopAffiliateId()
  return `https://bookshop.org/a/${affiliateId}/${normalizedIsbn}`
}

export function isbn13ToIsbn10(isbn) {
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

export function normalizeAsin(value) {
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
