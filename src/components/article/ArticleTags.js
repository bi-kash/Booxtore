import Link from "next/link"
import { Flex, Tag, Text } from "@chakra-ui/react"
import { TAG_ID_ROUTE } from "src/constanst/routes"

const TAG_COLORS = [
  { bg: "teal.50", color: "teal.700", hoverBg: "teal.100" },
  { bg: "purple.50", color: "purple.700", hoverBg: "purple.100" },
  { bg: "orange.50", color: "orange.700", hoverBg: "orange.100" },
  { bg: "blue.50", color: "blue.700", hoverBg: "blue.100" },
  { bg: "pink.50", color: "pink.700", hoverBg: "pink.100" },
  { bg: "green.50", color: "green.700", hoverBg: "green.100" },
  { bg: "red.50", color: "red.700", hoverBg: "red.100" },
  { bg: "cyan.50", color: "cyan.700", hoverBg: "cyan.100" },
]

function normalizeTag(tag) {
  if (typeof tag === "string") {
    return { name: tag, slug: tag.toLowerCase().replace(/\s+/g, "-") }
  }
  return {
    name: tag.name,
    slug: tag.slug || tag.name?.toLowerCase().replace(/\s+/g, "-"),
  }
}

export default function ArticleTags({ tags, size = "md" }) {
  if (!tags || tags.length === 0) return null

  const normalizedTags = tags.map(normalizeTag)
  const fontSize = size === "sm" ? "xs" : "sm"
  const py = size === "sm" ? "0" : "1"
  const px = size === "sm" ? "2" : "3"

  return (
    <Flex flexWrap="wrap" gap={2} alignItems="center">
      <Text fontSize={fontSize} color="gray.500" fontWeight="500">
        Tags:
      </Text>
      {normalizedTags.map((tag, index) => {
        const colors = TAG_COLORS[index % TAG_COLORS.length]
        return (
          <Tag
            key={tag.slug}
            as={Link}
            href={TAG_ID_ROUTE(tag.slug)}
            size={size}
            bg={colors.bg}
            color={colors.color}
            fontSize={fontSize}
            py={py}
            px={px}
            borderRadius="full"
            fontWeight="500"
            transition="all 0.2s ease"
            _hover={{
              bg: colors.hoverBg,
              transform: "translateY(-1px)",
              textDecoration: "none",
            }}
            cursor="pointer"
          >
            {tag.name}
          </Tag>
        )
      })}
    </Flex>
  )
}
