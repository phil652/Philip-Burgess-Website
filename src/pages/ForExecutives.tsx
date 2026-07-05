import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CTA } from '../components/CTA';
import { Section } from '../components/Section';
import { executiveValueProps, operatingModel } from '../data/site';
import { usePageMeta } from '../utils/meta';

export function ForExecutives() {
  usePageMeta(
    'For Executives | Philip Burgess UX Research Leadership',
    'How senior UX research leadership helps executives reduce risk, improve prioritization, understand confidence, and make better product decisions.',
  );

  return (
    <>
      <Section
        eyebrow="For Executives"
        title="Customer evidence for product, design, and business leaders who need better decisions."
        intro="Most research websites speak to researchers. This page is for leaders who need customer evidence translated into risk, opportunity, priority, confidence, and action."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {executiveValueProps.map((item) => (
            <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-950">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Executive Working Model" title="How Philip works with leaders." tone="white">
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
          Discuss executive research support <ArrowRight size={17} />
        </Link>
      </Section>
      <CTA />
    </>
  );
}
