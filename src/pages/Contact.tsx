import { Mail, Send } from 'lucide-react';
import { contactLinks, contactReasons, faqs } from '../data/site';
import { usePageMeta } from '../utils/meta';

export function Contact() {
  usePageMeta(
    'Contact Philip Burgess | UX Research Leadership',
    'Contact Philip Burgess for senior UX research leadership roles, consulting, ResearchOps, healthcare UX, and strategic research engagements.',
  );

  return (
    <>
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">Contact</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            Start a conversation about research leadership, consulting, or partnership.
          </h1>
          <p className="mt-5 text-base leading-7 text-slate-600">
            Recruiters, hiring teams, product and design leaders, healthcare organizations, government teams, consulting clients, prime contractors, and business partners are invited to reach out.
          </p>
          <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <Mail className="text-teal-800" size={22} />
              <a href="mailto:phil@philipburgess.net" className="font-semibold text-slate-950">phil@philipburgess.net</a>
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              {contactLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm font-semibold text-teal-800 transition hover:text-teal-950">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Choose a path</p>
            <div className="mt-4 grid gap-2">
              {contactReasons.map((reason) => (
                <a key={reason} href={`mailto:phil@philipburgess.net?subject=${encodeURIComponent(reason)}`} className="rounded-md bg-stone-50 px-3 py-2 text-sm font-semibold text-slate-800 transition hover:bg-teal-50 hover:text-teal-900">
                  {reason}
                </a>
              ))}
              <a href="/confidential-portfolio" className="rounded-md bg-slate-950 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
                View confidential portfolio process
              </a>
            </div>
          </div>
        </div>

        <form className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm" action="mailto:phil@philipburgess.net" method="post" encType="text/plain">
          <div className="grid gap-5">
            <label className="grid gap-2 text-sm font-semibold text-slate-800">
              Name
              <input className="rounded-md border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100" name="name" type="text" autoComplete="name" required />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-800">
              Email
              <input className="rounded-md border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100" name="email" type="email" autoComplete="email" required />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-800">
              Organization
              <input className="rounded-md border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100" name="organization" type="text" autoComplete="organization" />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-800">
              Message
              <textarea className="min-h-40 rounded-md border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100" name="message" required />
            </label>
            <button type="submit" className="inline-flex w-fit items-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
              <Send size={17} /> Send Message
            </button>
          </div>
        </form>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">FAQ</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">Common questions from recruiters, hiring teams, and consulting clients.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {faqs.map((item) => (
              <article key={item.question} className="rounded-lg border border-slate-200 bg-stone-50 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-950">{item.question}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
