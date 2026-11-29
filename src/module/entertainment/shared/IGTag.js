import { Link, Tooltip } from "@chakra-ui/react"
import { createRedirectPath } from "@/libs/redirect"

export default function IGTag({ username }) {
  return (
    <Tooltip aria-label="Visit instagram accoung" label="See on Insta" hasArrow>
      <Link
        fontWeight="bold"
        href={createRedirectPath(`https://www.instagram.com/${username}`)}
      >
        @{username}
      </Link>
    </Tooltip>
  )
}
