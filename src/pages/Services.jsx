import { Link } from "react-router-dom"
import SectionHeading from "../components/SectionHeading.jsx"
import { nav, services } from "../content.js"
import { useTitle } from "../hooks/useTitle.js"

export default function Services() {
  useTitle("Services")
  const page = nav.find((item) => item.to === "/services")

  return (
    <div className="page services-page">
      <SectionHeading index={page.index} path="services">
        Services
      </SectionHeading>
      <p className="lede">
        Work a company can hire. Each card says what the work is, and what is included.
      </p>
      <div className="service-bench">
        {services.map((service) => (
          <article className="service" key={service.index}>
            <div className="service-body">
              <p className="service-index">{service.index}</p>
              <h2>{service.title}</h2>
              <p className="service-text">{service.text}</p>
              <p className="service-label">Included</p>
              <ul className="service-includes">
                {service.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="service-stack">{service.stack}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="follow">
        <Link to="/contact">Start with one of these</Link>
      </p>
    </div>
  )
}
