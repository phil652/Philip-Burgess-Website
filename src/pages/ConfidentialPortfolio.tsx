import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CTA } from '../components/CTA';
import { Section } from '../components/Section';
import { confidentialPortfolio } from '../data/site';
import { usePageMeta } from '../utils/meta';

export function ConfidentialPortfolio() {
  usePageMeta(
    'Confidential Portfolio Request | Philip Burgess',
    'Request confidential or anonymized UX research leadership examples from Philip Burgess for hiring, consulting, ResearchOps, healthcare UX, and AI workflow conversations.',
  );

  return (
    <>
      <Section
        eyebrow="Confidential Portfolio"
        title="Request deeper examples without compromising sensitive work."
        intro="Much senior research leadership happens in confidential healthcare, enterprise, revenue, and operating contexts. This page explains what can be shared publicly and what can be discussed privately."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {confidentialPortfolio.map((item) => (
            <div key={item} className="flex gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <ShieldCheck className="mt-0.5 shrink-0 text-teal-800" size={22} />
              <p className="text-sm leading-6 text-slate-700">{item}</p>
            </div>
          ))}
        </div>
        <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
          Request confidential case examples <ArrowRight size={17} />
        </Link>
      </Section>
      <CTA />
    </>
  );
}
