import StorePage, { buildStoreProps, getStoreGenrePath } from "../store"
import { resolveGenre } from "@/libs/googleBooks"
import { getCountryCodeFromHeaders } from "@/libs/market"

export default StorePage

export async function getServerSideProps({ params, query, req }) {
  const inputGenre = params?.genre || "all"
  const resolvedGenre = resolveGenre(inputGenre)

  if (resolvedGenre.key !== inputGenre) {
    return {
      redirect: {
        destination: getStoreGenrePath(resolvedGenre.key),
        permanent: false,
      },
    }
  }

  const props = await buildStoreProps({
    genre: resolvedGenre.key,
    sort: query.sort,
    showFeaturedSections: false,
    countryCode: getCountryCodeFromHeaders(req.headers),
  })

  return {
    props,
  }
}
