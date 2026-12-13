import Link from "next/link";

export function NotFoundPanel() {
  return (
    <section className="page lost">
      <p className="lost-code mono">404</p>
      <h1 className="page-title">
        Shipment <em>off-route</em>
      </h1>
      <p className="page-lead">That route is not part of this portfolio. Let&apos;s get you back on track.</p>
      <div className="hero-actions">
        <Link className="btn" href="/">
          Back home
        </Link>
        <Link className="btn-ghost" href="/projects">
          See projects
        </Link>
      </div>
    </section>
  );
}
