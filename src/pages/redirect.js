import Head from "next/head"
import { useEffect } from "react"

import { normalizeRedirectTarget } from "@/libs/redirect"

export default function Redirect({ target }) {
  useEffect(() => {
    window.location.assign(target)
  }, [target])

  return (
    <>
      <Head>
        <title>Continue to destination | Booxtore</title>
        <meta name="robots" content="noindex,follow" />
      </Head>
      <main>
        <h1>Continue to destination</h1>
        <p>
          If you are not redirected,{" "}
          <a href={target}>continue to the destination</a>.
        </p>
      </main>
    </>
  )
}

export async function getServerSideProps({ query }) {
  const target = normalizeRedirectTarget(query.url)
  if (!target) return { notFound: true }

  return { props: { target } }
}
