import Link from "next/link"
import { Box, Flex, Heading, Tag, Text } from "@chakra-ui/react"
import { TAG_ID_ROUTE } from "src/constanst/routes"
import PageLayout from "../layout/PageLayout"

const CLOUD_COLORS = [
  { bg: "teal.50", color: "teal.700", hoverBg: "teal.100" },
  { bg: "purple.50", color: "purple.700", hoverBg: "purple.100" },
  { bg: "orange.50", color: "orange.700", hoverBg: "orange.100" },
  { bg: "blue.50", color: "blue.700", hoverBg: "blue.100" },
  { bg: "pink.50", color: "pink.700", hoverBg: "pink.100" },
  { bg: "green.50", color: "green.700", hoverBg: "green.100" },
  { bg: "red.50", color: "red.700", hoverBg: "red.100" },
  { bg: "cyan.50", color: "cyan.700", hoverBg: "cyan.100" },
]

export default function TagCloud({ tags }) {
  if (!tags || tags.length === 0) return null

  return (
    <PageLayout
      py={{ base: 6, md: 8 }}
      px={4}
      mx={{ base: 0, md: 6, xl: 10 }}
      my={{ base: 0, md: 4 }}
    >
      <Heading
        size="lg"
        textAlign="center"
        mb={6}
        color="gray.700"
        fontWeight="600"
      >
        Explore by Topic
      </Heading>
      <Flex
        flexWrap="wrap"
        gap={3}
        justifyContent="center"
        maxW="800px"
        mx="auto"
      >
        {tags.map((tag, index) => {
          const colors = CLOUD_COLORS[index % CLOUD_COLORS.length]
          const fontSize =
            tag.article_count > 10
              ? "md"
              : tag.article_count > 5
              ? "sm"
              : "xs"
          return (
            <Tag
              key={tag.slug}
              as={Link}
              href={TAG_ID_ROUTE(tag.slug)}
              bg={colors.bg}
              color={colors.color}
              fontSize={fontSize}
              py={2}
              px={4}
              borderRadius="full"
              fontWeight="500"
              transition="all 0.2s ease"
              _hover={{
                bg: colors.hoverBg,
                transform: "translateY(-2px)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                textDecoration: "none",
              }}
              cursor="pointer"
            >
              {tag.name}
              <Box
                as="span"
                ml={1.5}
                fontSize="xs"
                opacity={0.7}
                fontWeight="400"
              >
                ({tag.article_count})
              </Box>
            </Tag>
          )
        })}
      </Flex>
    </PageLayout>
  )
}
