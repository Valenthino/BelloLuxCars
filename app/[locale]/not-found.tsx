import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center">
      <div className="shell py-24 text-center">
        <p className="kicker">404</p>
        <h1 className="heading-lg mt-4">Page introuvable · Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-paper/60">
          Cette page n&apos;existe pas ou a été déplacée. — This page doesn&apos;t
          exist or has been moved.
        </p>
        <Link href="/fr" className="btn-outline mt-10">
          Retour à l&apos;accueil · Back home
        </Link>
      </div>
    </section>
  );
}
