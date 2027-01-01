import { useLayoutEffect, useRef, useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import SectionHeading from "../components/SectionHeading.jsx"
import { industries, industryBySlug, nav, templates } from "../content.js"
import { useTitle } from "../hooks/useTitle.js"
import { liveDemoUrl } from "../lib/demo.js"

const prices = [...new Set(templates.map((item) => item.price))].sort((a, b) => a - b)
const stacks = [...new Set(templates.flatMap((item) => item.stack))]

function toggleValue(list, value) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value]
}

function liveCount(slug) {
  return templates.filter((item) => item.industry === slug).length
}

export default function Templates() {
  const { slug } = useParams()
  const industry = slug ? industryBySlug(slug) : null
  const page = nav.find((item) => item.to === "/templates")
  const routeKey = slug ?? ""
  const [filterState, setFilterState] = useState({
    routeKey,
    industries: industry ? [industry.slug] : [],
    prices: [],
    stacks: [],
  })
  const selectedIndustries =
    filterState.routeKey === routeKey ? filterState.industries : industry ? [industry.slug] : []
  const selectedPrices = filterState.routeKey === routeKey ? filterState.prices : []
  const selectedStacks = filterState.routeKey === routeKey ? filterState.stacks : []
  const resultsRef = useRef(null)
  const [resultsMinHeight, setResultsMinHeight] = useState(0)

  useTitle(industry ? industry.label : "Templates")

  function updateFilters(patch) {
    setFilterState((current) => {
      const base =
        current.routeKey === routeKey
          ? current
          : {
              routeKey,
              industries: industry ? [industry.slug] : [],
              prices: [],
              stacks: [],
            }
      return { ...base, ...patch, routeKey }
    })
  }

  const visible = templates.filter((item) => {
    const industryOk =
      selectedIndustries.length === 0 || selectedIndustries.includes(item.industry)
    const priceOk = selectedPrices.length === 0 || selectedPrices.includes(item.price)
    const stackOk =
      selectedStacks.length === 0 || selectedStacks.some((stack) => item.stack.includes(stack))
    return industryOk && priceOk && stackOk
  })

  const filtersOn =
    selectedIndustries.length + selectedPrices.length + selectedStacks.length > 0

  useLayoutEffect(() => {
    const node = resultsRef.current
    if (!node || filtersOn) return undefined

    function measure() {
      setResultsMinHeight(node.offsetHeight)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    window.addEventListener("resize", measure)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [filtersOn, visible.length])

  function clearFilters() {
    updateFilters({
      industries: industry ? [industry.slug] : [],
      prices: [],
      stacks: [],
    })
  }

  if (slug && !industry) return <Navigate to="/industries" replace />

  return (
    <div className="page templates-page">
      <SectionHeading index={page.index} path={industry ? `industries/${industry.slug}` : "templates"}>
        {industry ? industry.label : "Templates"}
      </SectionHeading>
      <p className="lede">
        {industry
          ? industry.tagline
          : "Full products with a live preview, screenshots, and a price. Open a listing to look through the product, then launch the demo in a new tab."}
      </p>
      {industry ? (
        <p className="template-industry-back">
          <Link to="/industries">All industries</Link>
          <span aria-hidden="true"> · </span>
          <Link to="/templates">All templates</Link>
        </p>
      ) : (
        <p className="template-industry-back">
          <Link to="/industries">Browse by industry</Link>
        </p>
      )}
      <div className="templates-layout">
        <aside className="template-filters" aria-label="Template filters">
          <div className="template-filters-head">
            <h2>Filters</h2>
            <button
              type="button"
              className="template-filters-clear"
              onClick={clearFilters}
              disabled={!filtersOn || (industry && selectedIndustries.length === 1 && selectedIndustries[0] === industry.slug && selectedPrices.length === 0 && selectedStacks.length === 0)}
            >
              Clear
            </button>
          </div>

          <fieldset>
            <legend>Category</legend>
            {industries.map((entry) => (
              <label key={entry.slug}>
                <input
                  type="checkbox"
                  checked={selectedIndustries.includes(entry.slug)}
                  onChange={() =>
                    updateFilters({ industries: toggleValue(selectedIndustries, entry.slug) })
                  }
                />
                <span>
                  {entry.label}
                  <em>{liveCount(entry.slug)}</em>
                </span>
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend>Price</legend>
            {prices.map((price) => (
              <label key={price}>
                <input
                  type="checkbox"
                  checked={selectedPrices.includes(price)}
                  onChange={() => updateFilters({ prices: toggleValue(selectedPrices, price) })}
                />
                <span>${price}</span>
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend>Stack</legend>
            {stacks.map((stack) => (
              <label key={stack}>
                <input
                  type="checkbox"
                  checked={selectedStacks.includes(stack)}
                  onChange={() => updateFilters({ stacks: toggleValue(selectedStacks, stack) })}
                />
                <span>{stack}</span>
              </label>
            ))}
          </fieldset>
        </aside>

        <div
          className="templates-results"
          ref={resultsRef}
          style={resultsMinHeight ? { minHeight: resultsMinHeight } : undefined}
        >
          <p className="template-count">
            {visible.length} {visible.length === 1 ? "template" : "templates"}
          </p>
          {visible.length === 0 ? (
            <div className="template-empty">
              <p>
                {industry && liveCount(industry.slug) === 0
                  ? "No templates are listed in this industry yet."
                  : "No templates match these filters."}
              </p>
              <button type="button" className="line-button" onClick={clearFilters}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className="template-grid">
              {visible.map((item) => {
                const itemIndustry = industryBySlug(item.industry)
                const preview = liveDemoUrl(item.demoUrl)
                return (
                  <article className="template-card" key={item.slug}>
                    <Link to={`/templates/${item.slug}`} className="template-card-shot">
                      <img className="template-shot" src={item.preview} alt={item.previewAlt} />
                    </Link>
                    <div className="template-card-body">
                      <p className="template-kicker">
                        {itemIndustry?.label} · {item.category}
                      </p>
                      <div className="template-card-top">
                        <h2>
                          <Link to={`/templates/${item.slug}`}>{item.name}</Link>
                        </h2>
                        <p className="template-price">${item.price}</p>
                      </div>
                      <p className="template-blurb">{item.blurb}</p>
                      <p className="template-meta">
                        {item.aka} · {item.stack.join(" · ")}
                      </p>
                      <div className="template-card-actions">
                        {preview ? (
                          <a
                            className="hire-button"
                            href={preview}
                            target="_blank"
                            rel="noreferrer noopener"
                          >
                            Live Preview
                          </a>
                        ) : null}
                        <Link className="line-button" to={`/templates/${item.slug}`}>
                          View item
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
