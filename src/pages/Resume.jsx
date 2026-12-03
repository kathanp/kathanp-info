import SectionHeading from "../components/SectionHeading.jsx"
import { nav } from "../content.js"
import { useTitle } from "../hooks/useTitle.js"

const resumePdf = "/KathanP_Resume1.pdf"

export default function Resume() {
  useTitle("Resume")
  const page = nav.find((item) => item.to === "/resume")

  return (
    <div className="page">
      <SectionHeading index={page.index} path="resume">
        Resume
      </SectionHeading>
      <div className="resume-actions">
        <a className="print-button" href={resumePdf} download="KathanP_Resume1.pdf">
          download_cv()
        </a>
        <a className="print-button" href={resumePdf} target="_blank" rel="noreferrer">
          view_cv() ↗
        </a>
      </div>
      <iframe
        className="resume-frame"
        src={`${resumePdf}#toolbar=0&navpanes=0&view=FitH`}
        title="Kathan Patel resume"
      />
    </div>
  )
}
