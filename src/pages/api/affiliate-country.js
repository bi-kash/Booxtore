import { getAffiliateCountryCode } from "@/libs/affiliateLinks"

export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  res.setHeader("Cache-Control", "private, no-store")
  return res.status(200).json({
    countryCode: getAffiliateCountryCode(req.headers),
  })
}
