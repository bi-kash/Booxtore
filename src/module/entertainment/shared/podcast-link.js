import { Icon, Link } from "@chakra-ui/react"
import { createRedirectPath } from "@/libs/redirect"

export default function PodcastButton({ link, icon }) {
  if (!link) {
    throw new Error("PodcastButton: Link is undefined")
  }
  return (
    <Link href={createRedirectPath(link)}>
      <Icon boxSize="1.4em" as={icon} />
    </Link>
  )
}
