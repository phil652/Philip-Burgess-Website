import { ExpertiseCard } from '../components/Cards';
import { CTA } from '../components/CTA';
import { Section } from '../components/Section';
import { expertise, speakingTopics } from '../data/site';
import { usePageMeta } from '../utils/meta';

export function About() {
  usePageMeta(
    'About Philip Burgess | UX Research Leadership',
    'About Philip Burgess, a senior UX research leader with 18+ years across healthcare, telecom, fintech, ecommerce, SaaS, and enterprise digital products.',
  );

  return (
    <>
      <Section
        eyebrow="About"
        title="A senior UX research leader focused on clarity, credibility, and organizational impact."
        intro="Philip Burgess has 18+ years of experience helping organizations understand customers, improve digital products, and build mature research practices across healthcare, telecom, fintech, ecommerce, SaaS, and enterprise digital products."
      >
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <img
              src="/philip-burgess-headshot.jpeg"
              alt="Philip Burgess, senior UX research leader"
              className="aspect-[4/3] w-full object-cover object-center"
            />
            <div className="bg-slate-950 p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-300">Leadership Profile</p>
              <p className="mt-4 text-xl font-semibold leading-snug">
                Research leadership for teams operating in complex, regulated, high-stakes product environments.
              </p>
            </div>
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-700">
            <p>
              Philip works at the intersection of UX research, product strategy, ResearchOps, and executive decision-making. He is experienced in building research programs that help organizations move from scattered findings to durable customer understanding.
            </p>
            <p>
              His leadership style combines mixed-method research rigor with practical operating systems: mentoring researchers, coaching cross-functional partners, creating governance, improving insight visibility, and helping stakeholders understand what evidence means for product and business priorities.
            </p>
            <p>
              Across enterprise, healthcare, ecommerce, fintech, and consulting environments, Philip has helped teams make research more useful, more credible, and more connected to measurable outcomes.
            </p>
          </div>
        </div>
      </Section>

      <Section eyebrow="Leadership Strengths" title="What Philip brings to teams and clients." tone="white">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item) => (
            <ExpertiseCard key={item.title} {...item} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Speaking / Workshops"
        title="Topics for leadership offsites, product organizations, research teams, and partner conversations."
        intro="These topics position Philip for internal training, advisory sessions, panels, and executive education."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {speakingTopics.map((topic) => (
            <article key={topic.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-950">{topic.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{topic.audience}</p>
            </article>
          ))}
        </div>
      </Section>

      <CTA />
    </>
  );
}
