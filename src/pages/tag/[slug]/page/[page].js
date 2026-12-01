import Layout from "@/components/layout"
import ArticleList from "@/components/article/ArticleList"
import Meta from "@/components/meta"
import { fetchArticlesByTag, fetchTags } from "@/libs/api"
import { TAG_ID_ROUTE } from "src/constanst/routes"
import config from "@/contents/site-settings.json"

export default function TagPagePaginated({ articles, tag, pagination, page }) {
  return (
    <Layout>
      <Meta
        title={`${tag.name} Articles - Page ${page}`}
        url={`${TAG_ID_ROUTE(tag.slug)}/page/${page}`}
      />
      <ArticleList
        articles={articles}
        title="Tag:"
        subtitle={tag.name}
        url={tag.slug}
        pagination={pagination}
        tagMode
      />
    </Layout>
  )
}

export async function getStaticProps({ params }) {
  const page = parseInt(params.page)
  const postsPerPage = config.posts_per_page || 12
  const offset = (page - 1) * postsPerPage

  const { articles, tag, total } = await fetchArticlesByTag(params.slug, {
    limit: postsPerPage,
    offset,
  })

  if (!tag) {
    return { notFound: true }
  }

  return {
    props: {
      articles,
      tag,
      pagination: {
        current: page,
        pages: Math.ceil(total / postsPerPage),
      },
      page,
    },
    revalidate: 60,
  }
}

export async function getStaticPaths() {
  try {
    const postsPerPage = config.posts_per_page || 12
    const tags = await fetchTags({ limit: 30 })
    const paths = []

    for (const tag of tags) {
      const { total } = await fetchArticlesByTag(tag.slug, { limit: 1 })
      const pages = Math.ceil(total / postsPerPage)
      for (let i = 2; i <= pages; i++) {
        paths.push({ params: { slug: tag.slug, page: i.toString() } })
      }
    }

    return { paths, fallback: "blocking" }
  } catch (error) {
    console.error("Error generating tag pagination paths:", error)
    return { paths: [], fallback: "blocking" }
  }
}
