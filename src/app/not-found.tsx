import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
      <p className="eyebrow">Page not found</p>
      <h1 className="font-serif text-5xl leading-tight text-forest md:text-7xl">This page doesn’t exist.</h1>
      <p className="max-w-xl text-lg text-muted">The link may be out of date. Head back to the home page to explore KSR Greens.</p>
      <Link href="/" className="btn btn-fill">
        Back to home
      </Link>
    </section>
  );
}
