import { useSearchParams } from "react-router-dom";

export default function Contact() {
  const [params] = useSearchParams();
  const topic = params.get("topic") || "Project enquiry";

  return (
    <section className="cv-page">
      <h1>Contact Computer Vision</h1>
      <p>
        Prepare an enquiry with your project requirements and timeline.
        Add your Computer Vision contact’s address in your email app.
      </p>
      <a href={`mailto:?subject=${encodeURIComponent(topic)}`}>Open email draft</a>
    </section>
  );
}
