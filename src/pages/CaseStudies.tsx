import { CaseStudyCard } from '../components/Cards';
import { CTA } from '../components/CTA';
import { Section } from '../components/Section';
import { caseStudies, executiveDecisionExamples } from '../data/site';
import { usePageMeta } from '../utils/meta';

export function CaseStudies() {
  usePageMeta(
    'Case Studies | Philip Burgess UX Research',
    'Selected UX research leadership case studies covering ResearchOps, healthcare UX, revenue impact, governance, and AI-assisted research workflows.',
  );

  return (
    <>
      <Section
        eyebrow="Case Studies"
        title="Selected examples of research leadership, operational maturity, and strategic impact."
        intro="Each story is framed around the business problem, Philip’s leadership role, the research approach, stakeholder influence, and the outcomes the work enabled."
      >
        <div className="mb-8 rounded-lg border border-teal-200 bg-teal-50 p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-900">Confidentiality Note</p>
          <p className="mt-3 text-sm leading-6 text-teal-950">
            Many examples are anonymized, summarized, or framed at an executive level to protect confidential business, healthcare, and enterprise contexts while still showing the leadership approach and impact pattern.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.title} {...study} />
          ))}
        </div>
      </Section>
      <Section
        eyebrow="Executive Decision Examples"
        title="Examples of decisions research can help shape."
        intro="These anonymized examples show the kinds of executive and product decisions Philip’s research leadership is designed to support."
        tone="white"
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {executiveDecisionExamples.map((example) => (
            <div key={example} className="rounded-lg border border-slate-200 bg-stone-50 p-5 shadow-sm">
              <p className="text-sm leading-6 text-slate-700">{example}</p>
            </div>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
