import dynamic from "next/dynamic"
import { Box } from "@chakra-ui/react"
import Layout from "@/components/layout"
import Hero from "@/components/home/hero/index"
import Meta from "@/components/meta"
import { fetchHomeArticles, fetchTags } from "@/libs/api"

const ArticleList = dynamic(() => import("../components/article/ArticleList"))
const TagCloud = dynamic(() => import("../components/home/TagCloud"))

export default function Home({ homeArticles, tags = [] }) {
  const heroArticle = homeArticles[0] || null
  const remaining = homeArticles.slice(1)

  return (
    <Layout>
      <Meta url="/" />
      <Box
        as="main"
        bg="radial-gradient(circle at 15% 10%, rgba(15, 76, 92, 0.07), transparent 35%), radial-gradient(circle at 85% 20%, rgba(192, 132, 61, 0.08), transparent 30%), #fcfaf5"
        pt={{ base: 2, md: 4 }}
        pb={{ base: 8, md: 12 }}
      >
        {heroArticle && <Hero article={heroArticle} />}
        {tags.length > 0 && <TagCloud tags={tags} />}
        {remaining.length > 0 && (
          <ArticleList articles={remaining.slice(0, 6)} />
        )}
        {remaining.length > 6 && (
          <ArticleList
            articles={remaining.slice(6)}
            moreBtn
            moreBtnHref="/article"
          />
        )}
      </Box>
    </Layout>
  )
}

export async function getStaticProps() {
  try {
    const homeArticles = await fetchHomeArticles({ limit: 50 })
    const tags = await fetchTags({ limit: 30, sort: "frequency" })
    return {
      props: {
        homeArticles: homeArticles || [],
        tags: tags || [],
      },
      revalidate: 60,
    }
  } catch (error) {
    console.error("Error fetching home page data:", error)
    return {
      props: {
        homeArticles: [],
        tags: [],
      },
      revalidate: 30,
    }
  }
}
