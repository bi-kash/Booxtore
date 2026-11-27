import { getCountryCodeFromHeaders } from "@/libs/market"

export default function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store")
  return res.status(200).json({
    countryCode: getCountryCodeFromHeaders(req.headers),
  })
}
