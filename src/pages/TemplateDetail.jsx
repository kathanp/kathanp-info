import { useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import { industryBySlug, profile, templates } from "../content.js"
import { useTitle } from "../hooks/useTitle.js"
import { liveDemoUrl } from "../lib/demo.js"

export default function TemplateDetail() {
  const { slug } = useParams()
  const item = templates.find((entry) => entry.slug === slug)
  const [gallery, setGallery] = useState({ slug, shot: 0 })
  const shot = gallery.slug === slug ? gallery.shot : 0

  useTitle(item ? item.name : "Templates")

  if (!item) return <Navigate to="/templates" replace />

  const mail = `mailto:${profile.email}?subject=${encodeURIComponent(`Template — ${item.name}`)}`
  const current = item.gallery[shot] ?? item.gallery[0]
  const industry = industryBySlug(item.industry)
  const preview = liveDemoUrl(item.demoUrl)

  return (
    <div className={item.slug === "gardenlawn" ? "page template-detail-page template-gardenlawn" : "page template-detail-page"}>
      <p className="template-back">
        <Link to="/templates">Templates</Link>
        {industry ? (
          <>
            <span aria-hidden="true"> / </span>
            <Link to={`/industries/${industry.slug}`}>{industry.label}</Link>
          </>
        ) : null}
        <span aria-hidden="true"> / </span>
        <span>{item.name}</span>
      </p>

      <div className="market-item">
        <div className="market-gallery">
          <figure className="market-stage">
            <img src={current.src} alt={current.alt} />
          </figure>
          <div className="market-thumbs" role="tablist" aria-label="Product screenshots">
            {item.gallery.map((image, index) => (
              <button
                key={image.src}
                type="button"
                role="tab"
                aria-selected={index === shot}
                className={index === shot ? "market-thumb is-active" : "market-thumb"}
                onClick={() => setGallery({ slug, shot: index })}
              >
                <img src={image.src} alt="" />
                <span>{image.label}</span>
              </button>
            ))}
          </div>
        </div>

        <aside className="market-buy">
          <p className="template-kicker">
            {industry ? `${industry.label} · ${item.category}` : item.category}
          </p>
          <h1>{item.name}</h1>
          <p className="market-aka">{item.aka}</p>
          <p className="market-price">${item.price}</p>
          <p className="template-buy-note">One product. Source is delivered after purchase.</p>
          <div className="market-buy-actions">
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
            <a className="line-button" href={mail}>
              Ask to buy
            </a>
          </div>
          <dl className="market-facts">
            <div>
              <dt>Includes</dt>
              <dd>{item.includes.join(", ")}</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>{item.stack.join(", ")}</dd>
            </div>
            <div>
              <dt>For</dt>
              <dd>{item.audience}</dd>
            </div>
          </dl>
        </aside>
      </div>

      <section className="market-copy">
        <h2>Overview</h2>
        <p>{item.summary}</p>
      </section>

      <section className="market-copy">
        <h2>Key features</h2>
        <div className="market-features">
          {item.features.map((feature) => (
            <article key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="market-copy">
        <h2>Screens</h2>
        <div className="market-screens">
          {item.apps.map((app, index) => (
            <article key={app.name} className={index % 2 === 1 ? "is-flip" : undefined}>
              <img src={app.image} alt={app.alt} />
              <div>
                <h3>{app.name}</h3>
                <p>{app.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
