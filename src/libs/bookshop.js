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

export function buildAmazonUrl(isbn) {
  const normalized = String(isbn || "")
    .replace(/[^0-9Xx]/g, "")
    .toUpperCase()
  const associateId =
    process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_ID ||
    process.env.AMAZON_ASSOCIATE_ID ||
    ""
  const isbn10 = isbn13ToIsbn10(normalized)

  if (!isbn10 && normalized.length !== 13) return null

  const url = isbn10
    ? new URL(`https://www.amazon.com/dp/${isbn10}`)
    : new URL("https://www.amazon.com/s")

  if (!isbn10) url.searchParams.set("k", normalized)
  if (associateId) url.searchParams.set("tag", associateId)

  return url.toString()
}
