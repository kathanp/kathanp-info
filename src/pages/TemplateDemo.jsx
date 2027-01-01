import { useEffect } from "react"
import { Navigate, useParams } from "react-router-dom"
import { templates } from "../content.js"
import { liveDemoUrl } from "../lib/demo.js"

export default function TemplateDemo() {
  const { slug } = useParams()
  const item = templates.find((entry) => entry.slug === slug)
  const preview = liveDemoUrl(item?.demoUrl)

  useEffect(() => {
    if (preview) window.location.replace(preview)
  }, [preview])

  if (!item) return <Navigate to="/templates" replace />
  if (!preview) return <Navigate to={`/templates/${item.slug}`} replace />
  return null
}
