import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function ThankYouPage() {
  return (
    <section className="section grid min-h-[60vh] place-items-center">
      <div className="panel max-w-xl p-8 text-center">
        <CheckCircle2 className="mx-auto text-teal-500" size={44} />
        <h1 className="mt-5 text-3xl font-black text-slate-950 dark:text-white">Thanks for reaching out</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Your message flow is ready. Connect it to your preferred form backend when deploying.</p>
        <Link href="/" className="mt-6 inline-flex rounded-md bg-teal-500 px-5 py-3 text-sm font-black text-slate-950 hover:bg-teal-400">
          Back to home
        </Link>
      </div>
    </section>
  );
}
