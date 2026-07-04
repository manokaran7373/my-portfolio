import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section grid min-h-[60vh] place-items-center">
      <div className="panel max-w-xl p-8 text-center">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-teal-600 dark:text-teal-300">404</p>
        <h1 className="mt-4 text-3xl font-black text-slate-950 dark:text-white">Page not found</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">The page may have moved, or the link is not available yet.</p>
        <Link href="/" className="mt-6 inline-flex rounded-md bg-teal-500 px-5 py-3 text-sm font-black text-slate-950 hover:bg-teal-400">
          Go home
        </Link>
      </div>
    </section>
  );
}
