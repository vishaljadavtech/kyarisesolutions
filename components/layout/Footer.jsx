import { ArrowUp } from "lucide-react";
import { nav, site } from "@/data/site";
import { featuredProjects } from "@/data/projects";
import { services } from "@/data/services";
import BackToTop from "@/components/ui/BackToTop";
import TransitionLink from "@/components/ui/TransitionLink";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__intro">
            <p className="footer__headline">Small enough to care.</p>
            <p>
              Kyarise Solutions is an independent technology partner. We design and build websites, mobile apps,
              dashboards and video content for businesses that want to move faster.
            </p>
          </div>
        </div>

        <div className="footer__cols">
          <nav aria-label="Footer">
            <h2>Explore</h2>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href}>{item.label}</TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2>Services</h2>
            <ul>
              {services.map((service) => (
                <li key={service.id}>
                  <TransitionLink href="/#services">{service.title}</TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Selected projects</h2>
            <ul>
              {featuredProjects.map((project) => (
                <li key={project.slug}>
                  <TransitionLink href={`/projects/${project.slug}`}>{project.name}</TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>{site.location}</li>
              {site.social.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            &copy; {year} {site.name}. All rights reserved.
          </span>
          <BackToTop>
            <span className="to-top__icon" aria-hidden="true">
              <ArrowUp />
            </span>
            Back to top
          </BackToTop>
        </div>
      </div>
    </footer>
  );
}
