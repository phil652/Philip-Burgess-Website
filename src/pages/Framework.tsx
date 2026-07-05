import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CTA } from '../components/CTA';
import { Section } from '../components/Section';
import { manifesto, operatingModel, signatureFramework } from '../data/site';
import { usePageMeta } from '../utils/meta';

export function Framework() {
  usePageMeta(
    'Insight-to-Impact Framework | Philip Burgess',
    'Philip Burgess’s signature UX research leadership framework for moving from business questions to evidence, executive decisions, and product outcomes.',
  );

  return (
    <>
      <Section
        eyebrow="Signature Framework"
        title="Insight-to-Impact Research Leadership System"
        intro="A practical operating model for turning customer evidence into executive decisions, product priorities, and measurable outcomes."
      >
        <div className="mb-8 rounded-lg bg-slate-950 p-6 text-white shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-300">Manifesto</p>
          <div className="mt-5 grid gap-3 md:grid-cols-5">
            {manifesto.map((item) => (
              <p key={item} className="rounded-md border border-white/10 bg-white/8 p-4 text-sm leading-6 text-slate-200">
                {item}
              </p>
            ))}
          </div>
        </div>
        <div className="grid gap-5 lg:grid-cols-5">
          {signatureFramework.map((item, index) => (
            <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Principle {index + 1}</p>
              <h2 className="mt-3 text-xl font-semibold text-slate-950">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Operating Rhythm" title="How the system works in practice." tone="white">
        <div className="grid gap-4 lg:grid-cols-5">
          {operatingModel.map((item, index) => (
            <div key={item.step} className="rounded-lg border border-slate-200 bg-stone-50 p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Step {index + 1}</p>
              <h3 className="mt-3 text-lg font-semibold text-slate-950">{item.step}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
        <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
          Discuss the framework <ArrowRight size={17} />
        </Link>
      </Section>
      <CTA />
    </>
  );
}
