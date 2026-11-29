const socialAccounts = [
  { name: "Instagram", key: "instagram_account", domain: "instagram.com" },
  { name: "Twitter", key: "twitter_account", domain: "twitter.com" },
  { name: "Facebook", key: "facebook_account", domain: "facebook.com" },
]

export function getConfiguredSocialLinks(config) {
  return socialAccounts.flatMap(({ name, key, domain }) => {
    const account = config[key]?.trim()
    if (!account) return []

    const url = `https://www.${domain}/${account.replace(/^@/, "")}`
    return [
      {
        name,
        redirectHref: `/redirect?url=${encodeURIComponent(url)}`,
      },
    ]
  })
}
