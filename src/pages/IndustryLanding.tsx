import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CTA } from '../components/CTA';
import { Section } from '../components/Section';
import { industryLandingPages } from '../data/site';
import { usePageMeta } from '../utils/meta';

export function IndustryLanding() {
  const { slug } = useParams();
  const page = industryLandingPages.find((item) => item.slug === slug) ?? industryLandingPages[0];

  usePageMeta(`${page.title} | Philip Burgess`, `${page.problem} ${page.offer}`);

  return (
    <>
      <Section eyebrow="Focused Offering" title={page.title} intro={page.audience}>
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Problem</p>
            <p className="mt-3 text-base leading-7 text-slate-700">{page.problem}</p>
          </article>
          <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Offer</p>
            <p className="mt-3 text-base leading-7 text-slate-700">{page.offer}</p>
          </article>
        </div>
      </Section>

      <Section eyebrow="Proof Signals" title="Why this is a credible fit." tone="white">
        <div className="grid gap-4 md:grid-cols-3">
          {page.proof.map((item) => (
            <div key={item} className="flex gap-3 rounded-lg border border-slate-200 bg-stone-50 p-5 shadow-sm">
              <CheckCircle2 className="mt-0.5 shrink-0 text-teal-800" size={20} />
              <p className="text-sm leading-6 text-slate-700">{item}</p>
            </div>
          ))}
        </div>
        <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
          Start a conversation <ArrowRight size={17} />
        </Link>
      </Section>
      <CTA />
    </>
  );
}
