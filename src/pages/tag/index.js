import Link from "next/link"
import Layout from "@/components/layout"
import Meta from "@/components/meta"
import { fetchTags } from "@/libs/api"
import { TAG_ID_ROUTE } from "src/constanst/routes"
import PageLayout from "@/components/layout/PageLayout"
import {
  Box,
  Flex,
  Heading,
  SimpleGrid,
  Tag,
  Text,
  VStack,
} from "@chakra-ui/react"

const TAG_COLORS = [
  { bg: "teal.50", color: "teal.700", border: "teal.200" },
  { bg: "purple.50", color: "purple.700", border: "purple.200" },
  { bg: "orange.50", color: "orange.700", border: "orange.200" },
  { bg: "blue.50", color: "blue.700", border: "blue.200" },
  { bg: "pink.50", color: "pink.700", border: "pink.200" },
  { bg: "green.50", color: "green.700", border: "green.200" },
  { bg: "red.50", color: "red.700", border: "red.200" },
  { bg: "cyan.50", color: "cyan.700", border: "cyan.200" },
]

export default function TagsIndex({ tags }) {
  return (
    <Layout>
      <Meta title="All Tags" url="/tag" description="Browse all tags on Booxtore" />
      <PageLayout
        py={{ base: 8, md: 12 }}
        px={4}
        mx={{ base: 0, md: 6, xl: 10 }}
        my={{ base: 0, md: 5 }}
      >
        <Heading
          size="2xl"
          textAlign="center"
          mb={8}
          color="gray.800"
        >
          All Tags
        </Heading>
        <SimpleGrid columns={{ base: 2, sm: 3, md: 4, lg: 5 }} spacing={4} maxW="1000px" mx="auto">
          {tags.map((tag, index) => {
            const colors = TAG_COLORS[index % TAG_COLORS.length]
            return (
              <Box
                key={tag.slug}
                as={Link}
                href={TAG_ID_ROUTE(tag.slug)}
                bg={colors.bg}
                border="1px solid"
                borderColor={colors.border}
                borderRadius="lg"
                p={4}
                textAlign="center"
                transition="all 0.2s ease"
                _hover={{
                  transform: "translateY(-3px)",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                  textDecoration: "none",
                }}
              >
                <Text fontWeight="600" color={colors.color} fontSize="sm">
                  {tag.name}
                </Text>
                <Text fontSize="xs" color="gray.500" mt={1}>
                  {tag.article_count} {tag.article_count === 1 ? "article" : "articles"}
                </Text>
              </Box>
            )
          })}
        </SimpleGrid>
      </PageLayout>
    </Layout>
  )
}

export async function getStaticProps() {
  try {
    const tags = await fetchTags({ limit: 200, sort: "frequency" })
    return {
      props: { tags: tags || [] },
      revalidate: 60,
    }
  } catch (error) {
    console.error("Error fetching tags:", error)
    return {
      props: { tags: [] },
      revalidate: 30,
    }
  }
}
