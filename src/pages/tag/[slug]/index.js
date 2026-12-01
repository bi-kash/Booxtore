import Layout from "@/components/layout"
import ArticleList from "@/components/article/ArticleList"
import Meta from "@/components/meta"
import { fetchArticlesByTag, fetchTags } from "@/libs/api"
import { TAG_ID_ROUTE } from "src/constanst/routes"
import config from "@/contents/site-settings.json"

export default function TagPage({ articles, tag, pagination }) {
  return (
    <Layout>
      <Meta
        title={`${tag.name} Articles`}
        url={TAG_ID_ROUTE(tag.slug)}
        description={
          tag.description || `Articles tagged with "${tag.name}" on Booxtore`
        }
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
  const postsPerPage = config.posts_per_page || 12
  const { articles, tag, total } = await fetchArticlesByTag(params.slug, {
    limit: postsPerPage,
    offset: 0,
  })

  if (!tag) {
    return { notFound: true }
  }

  return {
    props: {
      articles,
      tag,
      pagination: {
        current: 1,
        pages: Math.ceil(total / postsPerPage),
      },
    },
    revalidate: 60,
  }
}

export async function getStaticPaths() {
  try {
    const tags = await fetchTags({ limit: 50 })
    return {
      paths: tags.map(tag => ({ params: { slug: tag.slug } })),
      fallback: "blocking",
    }
  } catch (error) {
    console.error("Error generating tag paths:", error)
    return { paths: [], fallback: "blocking" }
  }
}
