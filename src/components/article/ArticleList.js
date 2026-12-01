import { useContext } from "react"
import { Flex, Heading, chakra, Center, SimpleGrid } from "@chakra-ui/react"
import ArticleCard from "@/components/article/ArticleCard"
import ArticleCategoryNav from "./ArticleCategoryNav"
import PrimaryButton from "../buttons/PrimaryButton"
import Pagination from "../pagination"
import PageLayout from "../layout/PageLayout"
import { useGlobalContext } from "src/context"
import {
  ARTICLE_PAGE_ROUTE,
  CATEGORY_ID_ROUTE,
  TAG_ID_ROUTE,
} from "src/constanst/routes"

export default function ArticleList({
  articles = [],
  pagination,
  title = "",
  subtitle = "",
  moreBtn = false,
  moreBtnHref = "/",
  nav,
  type,
  url,
  tagMode = false,
}) {
  const { categories } = useGlobalContext()

  // Determine pagination links based on whether it's a category page
  const getPaginationLink = () => {
    if (tagMode && url) {
      return {
        href: page =>
          page === 1 ? `/tag/[slug]` : `/tag/[slug]/page/[page]`,
        as: page =>
          page === 1
            ? TAG_ID_ROUTE(url)
            : `${TAG_ID_ROUTE(url)}/page/${page}`,
      }
    } else if (url) {
      // Category page
      return {
        href: page =>
          page === 1 ? `/category/[slug]` : `/category/[slug]/page/[page]`,
        as: page =>
          page === 1
            ? CATEGORY_ID_ROUTE(url)
            : `${CATEGORY_ID_ROUTE(url)}/page/${page}`,
      }
    } else {
      // Article/All page
      return {
        href: page => (page === 1 ? "/article" : "/article/page/[page]"),
        as: page => (page === 1 ? "/article" : ARTICLE_PAGE_ROUTE(page)),
      }
    }
  }

  return (
    <PageLayout
      py={{ base: 8, md: 10 }}
      px={4}
      bg="linear-gradient(180deg, rgba(242, 238, 228, 0.45) 0%, rgba(252, 250, 245, 0.95) 100%)"
      borderRadius={{ base: "none", md: "xl" }}
      border={{ base: "none", md: "1px solid" }}
      borderColor={{ base: "transparent", md: "rgba(15, 76, 92, 0.08)" }}
      boxShadow={{ base: "none", md: "0 8px 24px rgba(16, 33, 58, 0.05)" }}
      mx={{ base: 0, md: 6, xl: 10 }}
      my={{ base: 0, md: 5 }}
    >
      <Flex
        flexDir={{ base: "column", sm: "row" }}
        alignItems={{ base: "center", xl: "flex-end" }}
        justify={{ base: "center", sm: "center" }}
        textAlign="center"
        mb={1}
      >
        {title && (
          <Heading
            className="page-title"
            color={!subtitle ? "black" : "gray.400"}
            size="2xl"
            display="block"
            mr={subtitle ? 2 : 0}
          >
            {title}
          </Heading>
        )}
        {subtitle && (
          <Heading
            className="page-title"
            itemProp={type === "author" ? "author" : "article-list"}
            id={type === "author" ? subtitle : undefined}
            size="2xl"
            display="block"
          >
            {subtitle}
          </Heading>
        )}
      </Flex>

      {nav && <ArticleCategoryNav categories={categories} />}

      <chakra.div as="main" minH="40vh">
        <SimpleGrid
          w="100%"
          columns={{ base: 1, md: 2, lg: 3 }}
          mt={nav ? 0 : 8}
        >
          {articles.length > 0 &&
            articles.map((ar, i) => <ArticleCard key={i} article={ar} />)}
        </SimpleGrid>
      </chakra.div>

      {pagination && (
        <Pagination
          current={pagination.current}
          pages={pagination.pages}
          link={getPaginationLink()}
        />
      )}

      {moreBtn && (
        <Flex justifyContent="center" mt={6}>
          <PrimaryButton bgColor="gray.800" color="white" href={moreBtnHref}>
            Show More
          </PrimaryButton>
        </Flex>
      )}
    </PageLayout>
  )
}
