export default function SectionHeading({ index, path, children }) {
  const slug = path || String(children).toLowerCase().replace(/\s+/g, "-")

  return (
    <h1 className="section-heading">
      <span className="section-mark" aria-hidden="true">
        {index ? <span className="section-index">[{index}]</span> : null}
        {index ? <span className="section-dash"> — </span> : null}
        <span className="section-path">/{slug}</span>
      </span>
      <span className="section-title">{children}</span>
    </h1>
  )
}
