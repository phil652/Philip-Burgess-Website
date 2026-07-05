import { ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CTA } from '../components/CTA';
import { Section } from '../components/Section';
import { caseStudies } from '../data/site';
import { usePageMeta } from '../utils/meta';

export function CaseStudyDetail() {
  const { slug } = useParams();
  const study = caseStudies.find((item) => item.slug === slug) ?? caseStudies[0];

  usePageMeta(`${study.title} | Philip Burgess Case Study`, study.summary);

  return (
    <>
      <Section eyebrow="Case Study" title={study.title} intro={study.summary}>
        <div className="rounded-lg border border-teal-200 bg-teal-50 p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-900">Confidentiality Note</p>
          <p className="mt-3 text-sm leading-6 text-teal-950">
            This story is summarized to protect confidential business, healthcare, and enterprise contexts while still showing the leadership approach and impact pattern.
          </p>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <DetailBlock title="Business Context" items={[study.challenge]} />
          <DetailBlock title="Philip’s Role" items={[study.role]} />
          <DetailBlock title="Approach" items={[study.approach]} />
          <DetailBlock title="Constraints" items={study.constraints} />
          <DetailBlock title="Methods" items={study.methods} />
          <DetailBlock title="Stakeholders" items={study.stakeholders} />
          <DetailBlock title="What Changed" items={study.whatChanged} />
          <DetailBlock title="Impact" items={[study.impact, ...study.outcomes]} />
          <DetailBlock title="What I’d Do Next" items={[study.nextStep]} />
        </div>
        <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
          Request confidential examples <ArrowRight size={17} />
        </Link>
      </Section>
      <CTA />
    </>
  );
}

function DetailBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-950">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
