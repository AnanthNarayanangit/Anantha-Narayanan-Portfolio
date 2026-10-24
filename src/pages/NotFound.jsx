import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";

export default function NotFound() {
  return (
    <PageTransition>
      <section className="container-edit flex min-h-screen flex-col items-center justify-center text-center">
        <p className="label-meta text-signal">404</p>
        <h1 className="mt-4 font-display text-4xl text-paper md:text-6xl">Page not found</h1>
        <p className="mt-4 text-muted">The page you&rsquo;re looking for doesn&rsquo;t exist.</p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center border border-line px-6 py-3 text-sm text-paper transition hover:border-signal hover:text-signal"
        >
          Back to portfolio
        </Link>
      </section>
    </PageTransition>
  );
}
