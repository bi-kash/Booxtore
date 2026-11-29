export function createRedirectPath(target) {
  return `/redirect?url=${encodeURIComponent(target)}`
}

export function normalizeRedirectTarget(value) {
  if (typeof value !== "string" || !value.trim()) return null

  const target = value.trim()
  const normalizedTarget = /^https?:\/\//i.test(target)
    ? target
    : /^mailto:/i.test(target)
    ? target
    : `https://${target}`

  try {
    const url = new URL(normalizedTarget)
    if (url.protocol === "mailto:") {
      return url.pathname.includes("@") && !/\s/.test(url.pathname)
        ? url.href
        : null
    }

    if (
      (url.protocol === "http:" || url.protocol === "https:") &&
      url.hostname
    ) {
      return url.href
    }
  } catch (error) {
    return null
  }

  return null
}
