import { Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";

// Direct contact channels. There is no form: visitors reach the team by email,
// WhatsApp or phone.
export default function Contact({ headingLevel = "h2" } = {}) {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading level={headingLevel} id="contact-title" eyebrow="Start a project" title="Have an idea? Let's make it real." />
        <p className="lead contact-section__lead">
          Tell us what you are building, your timeline and your goals. We reply within a few hours on business days.
        </p>

        <ul className="channels">
          <li>
            <a href={`mailto:${site.email}`} className="channel">
              <Mail aria-hidden="true" />
              <span className="channel__label">Email</span>
              <span className="channel__value">{site.email}</span>
            </a>
          </li>
          <li>
            <a href={site.whatsappHref} className="channel" target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" />
              <span className="channel__label">WhatsApp</span>
              <span className="channel__value">{site.phone}</span>
            </a>
          </li>
          <li>
            <a href={site.phoneHref} className="channel">
              <Phone aria-hidden="true" />
              <span className="channel__label">Call</span>
              <span className="channel__value">{site.phone}</span>
            </a>
          </li>
        </ul>

        <dl className="contact-meta">
          <div>
            <dt>Location</dt>
            <dd>{site.location}</dd>
          </div>
          <div>
            <dt>Response time</dt>
            <dd>{site.responseTime}</dd>
          </div>
          <div>
            <dt>Follow</dt>
            <dd className="contact-meta__social">
              {site.social.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
