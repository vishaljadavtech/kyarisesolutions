import { Plus } from "lucide-react";
import { faqs } from "@/data/content";
import { site } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";

// Native <details> keeps the answers in the HTML for search engines and works
// without JavaScript. The same questions and answers feed the FAQPage schema.
export default function FAQ({ headingLevel = "h2" } = {}) {
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="container faq">
        <div className="faq__aside">
          <SectionHeading level={headingLevel} id="faq-title" eyebrow="Questions" title="Before we start." />
          <p>
            Every project is different. If your question is not here, send a message and we will reply within a few
            hours on business days.
          </p>
          <a className="link-arrow" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>

        <div className="faq__list">
          {faqs.map((faq, index) => (
            <details className="faq__item" key={faq.question} name="faq" open={index === 0}>
              <summary>
                <h3>{faq.question}</h3>
                <span className="faq__icon" aria-hidden="true">
                  <Plus />
                </span>
              </summary>
              <p className="faq__answer">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
