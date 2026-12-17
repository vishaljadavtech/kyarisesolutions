import TransitionLink from "@/components/ui/TransitionLink";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="notfound">
      <p className="notfound__code" aria-hidden="true">
        404
      </p>
      <div>
        <h1>This page does not exist.</h1>
        <p className="lead" style={{ marginTop: "1rem" }}>
          The link may be out of date. You can return to the homepage or go straight to our projects.
        </p>
      </div>
      <div className="hero__actions">
        <TransitionLink href="/" className="btn">
          Back to homepage
        </TransitionLink>
        <TransitionLink href="/#projects" className="btn btn--ghost">
          See our projects
        </TransitionLink>
      </div>
    </section>
  );
}
