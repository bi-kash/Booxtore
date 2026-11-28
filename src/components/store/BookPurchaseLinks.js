import { useEffect, useState } from "react"
import { Button, Icon, Tooltip, VStack } from "@chakra-ui/react"
import { FaAmazon } from "react-icons/fa"
import { FiBookOpen } from "react-icons/fi"
import { buildAmazonUrl, buildBookshopUrl } from "@/libs/bookshop"
import { normalizeCountryCode } from "@/libs/market"

const COUNTRY_CACHE_KEY = "booxtore-country-code"
let countryDetectionPromise

function detectCountryCode() {
  if (!countryDetectionPromise) {
    countryDetectionPromise = (async () => {
      try {
        const response = await fetch("/api/market")
        if (response.ok) {
          const data = await response.json()
          const countryCode = normalizeCountryCode(data?.countryCode)
          if (countryCode) return countryCode
        }
      } catch (error) {
        // Continue to client-side geolocation when no edge country header is available.
      }

      try {
        const response = await fetch("https://ipapi.co/country/")
        if (!response.ok) return ""
        return normalizeCountryCode(await response.text())
      } catch (error) {
        return ""
      }
    })()
  }

  return countryDetectionPromise
}

function readCachedCountry() {
  try {
    return normalizeCountryCode(
      window.sessionStorage.getItem(COUNTRY_CACHE_KEY)
    )
  } catch (error) {
    return ""
  }
}

function cacheCountry(countryCode) {
  try {
    window.sessionStorage.setItem(COUNTRY_CACHE_KEY, countryCode)
  } catch (error) {
    return
  }
}

export default function BookPurchaseLinks({ asin, isbn, initialCountryCode }) {
  const [countryCode, setCountryCode] = useState(initialCountryCode || "")
  const amazonUrl = buildAmazonUrl(asin, isbn)
  const bookshopUrl = buildBookshopUrl(isbn)

  useEffect(() => {
    if (initialCountryCode) return

    let active = true
    const cachedCountry = readCachedCountry()

    if (cachedCountry) {
      setCountryCode(cachedCountry)
      return () => {
        active = false
      }
    }

    detectCountryCode().then(detectedCountry => {
      if (!active || !detectedCountry) return
      cacheCountry(detectedCountry)
      setCountryCode(detectedCountry)
    })

    return () => {
      active = false
    }
  }, [initialCountryCode])

  return (
    <VStack spacing={2} w="100%" align="center">
      {countryCode === "US" && bookshopUrl && (
        <Tooltip label="Buy from Bookshop.org to support independent bookstores">
          <Button
            as="a"
            href={bookshopUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
            w="full"
            px={4}
            leftIcon={<Icon as={FiBookOpen} />}
            bg="#4F9D69"
            color="white"
            _hover={{ bg: "#43875A" }}
            aria-label="Buy this book from Bookshop.org"
          >
            Buy from Bookshop.org
          </Button>
        </Tooltip>
      )}

      {amazonUrl && (
        <Tooltip label="Buy this book on Amazon">
          <Button
            as="a"
            href={amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
            w="full"
            px={4}
            leftIcon={<Icon as={FaAmazon} />}
            bg="#FF9900"
            color="#111111"
            _hover={{ bg: "#F3A847" }}
            aria-label="Buy this book on Amazon"
          >
            Buy from Amazon
          </Button>
        </Tooltip>
      )}
    </VStack>
  )
}
