import Link from "next/link"
import Image from "next/image"
import { Box, Heading, SimpleGrid, Text, VStack } from "@chakra-ui/react"
import { ARTICLE_ID_ROUTE } from "src/constanst/routes"

export default function RelatedArticles({ articles }) {
  if (!articles || articles.length === 0) return null

  return (
    <Box mt={10} mb={6} pt={8} borderTop="1px solid" borderColor="gray.200">
      <Heading
        as="h3"
        fontSize="lg"
        fontWeight="600"
        mb={6}
        color="gray.700"
      >
        You Might Also Like
      </Heading>
      <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={5}>
        {articles.map(article => (
          <Box
            key={article.slug}
            as={Link}
            href={ARTICLE_ID_ROUTE(article.slug)}
            bg="white"
            borderRadius="lg"
            overflow="hidden"
            boxShadow="0 1px 3px rgba(0,0,0,0.06)"
            transition="all 0.2s ease"
            _hover={{
              boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
              transform: "translateY(-2px)",
              textDecoration: "none",
            }}
          >
            {article.image_url && (
              <Box h="140px" position="relative" bg="brand.parchment">
                <Image
                  src={article.image_url}
                  alt={article.title}
                  fill
                  style={{ objectFit: "contain" }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  quality={40}
                />
              </Box>
            )}
            <VStack align="start" p={3} spacing={1}>
              <Text
                fontSize="sm"
                fontWeight="600"
                color="gray.800"
                noOfLines={2}
                lineHeight="1.4"
              >
                {article.title}
              </Text>
              {article.category && (
                <Text fontSize="xs" color="gray.500" textTransform="uppercase">
                  {article.category.name || article.category}
                </Text>
              )}
            </VStack>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  )
}
