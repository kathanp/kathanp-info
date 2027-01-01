import { Link } from "react-router-dom"
import SectionHeading from "../components/SectionHeading.jsx"
import { industries, nav, templates } from "../content.js"
import { useTitle } from "../hooks/useTitle.js"

export default function Industries() {
  useTitle("Industries")
  const page = nav.find((item) => item.to === "/templates")

  return (
    <div className="page industries-page">
      <SectionHeading index={page.index} path="industries">
        Industries
      </SectionHeading>
      <p className="lede">
        Templates grouped by the businesses they serve. Open a category to see the products listed
        there now.
      </p>
      <div className="industry-grid">
        {industries.map((industry, index) => {
          const live = templates.filter((item) => item.industry === industry.slug).length
          return (
            <Link className="industry-card" key={industry.slug} to={`/industries/${industry.slug}`}>
              <p className="industry-index">{String(index + 1).padStart(2, "0")}</p>
              <p className="industry-count">
                {live} {live === 1 ? "template" : "templates"}
              </p>
              <h2>{industry.label}</h2>
              <p>{industry.tagline}</p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
