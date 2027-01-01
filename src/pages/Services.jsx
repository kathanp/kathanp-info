import { Link } from "react-router-dom"
import SectionHeading from "../components/SectionHeading.jsx"
import { nav, services, servicesDelivery, servicesFollowNote, servicesIntro } from "../content.js"
import { useTitle } from "../hooks/useTitle.js"

export default function Services() {
  useTitle("Services")
  const page = nav.find((item) => item.to === "/services")

  return (
    <div className="page services-page">
      <div className="services-head">
        <SectionHeading index={page.index} path="services">
          Services
        </SectionHeading>
        <p className="lede">
          {servicesIntro} {servicesDelivery}
        </p>
      </div>
      <div className="service-bench">
        {services.map((service) => (
          <article className="service" key={service.title}>
            <div className="service-body">
              <h2>{service.title}</h2>
              <p className="service-text">{service.text}</p>
              <p className="service-price">From ${service.price.toLocaleString("en-US")}</p>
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
      <div className="service-close">
        <p className="service-follow-note">{servicesFollowNote}</p>
        <p className="follow">
          <Link to="/contact">Start with one of these</Link>
        </p>
      </div>
    </div>
  )
}
