import { ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export function CTA() {
  return (
    <section className="bg-slate-950 py-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-300">Let’s talk</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-normal sm:text-4xl">
            Need senior research leadership for a product, team, or complex customer experience?
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
            Recruiters, hiring teams, consulting clients, government organizations, healthcare teams, and prime contractors are welcome to reach out.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex w-fit items-center gap-2 rounded-md bg-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
        >
          <Mail size={18} /> Contact Philip <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
