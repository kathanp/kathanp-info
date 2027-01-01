function pageIsLocal() {
  if (typeof window === "undefined") return false
  const host = window.location.hostname
  return host === "localhost" || host === "127.0.0.1"
}

function urlIsLocal(url) {
  try {
    const host = new URL(url).hostname
    return host === "localhost" || host === "127.0.0.1"
  } catch {
    return false
  }
}

export function liveDemoUrl(url) {
  if (!url) return null
  if (!/^https?:\/\//i.test(url)) return url
  if (urlIsLocal(url) && !pageIsLocal()) return null
  return url
}
