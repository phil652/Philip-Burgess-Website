import { ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArticleCard, ExpertiseCard } from '../components/Cards';
import { CTA } from '../components/CTA';
import { Section } from '../components/Section';
import {
  articles,
  differentiatedLeadership,
  expertise,
  failureModes,
  featuredExperience,
  impactDashboard,
  industryLandingPages,
  leadershipPrinciples,
  leadershipScorecards,
  authoritySignals,
  metrics,
  operatingModel,
  proofStrip,
  skillsMatrix,
  testimonials,
  trustSignals,
  whyPhilip,
} from '../data/site';
import { usePageMeta } from '../utils/meta';

export function Home() {
  usePageMeta(
    'Philip Burgess | Senior UX Research Leader',
    'Senior UX Research Leader specializing in research strategy, ResearchOps, human-centered design, and measurable business outcomes.',
  );

  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(20,184,166,0.18),transparent_38%),radial-gradient(circle_at_80%_10%,rgba(245,158,11,0.16),transparent_28%)]" />
        <div className="relative mx-auto grid min-h-[650px] max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1.12fr_0.88fr] md:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">Philip Burgess</p>
            <h1 className="mt-5 max-w-5xl text-4xl font-semibold tracking-normal text-balance sm:text-6xl">
              Senior UX Research Leader | Research Strategy | Research Operations | Human-Centered Design
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">
              I help organizations turn customer insight into better products, stronger experiences, and measurable business outcomes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/experience" className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300">
                View Experience <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                <Mail size={17} /> Contact Me
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/8 p-6 shadow-2xl backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-200">Executive research profile</p>
            <div className="mt-6 grid gap-4">
              {trustSignals.map(({ text, icon: Icon }) => (
                <div key={text} className="flex gap-4 rounded-md border border-white/10 bg-white/6 p-4">
                  <Icon className="mt-1 text-teal-300" size={21} />
                  <p className="text-sm leading-6 text-slate-200">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-5 lg:px-8">
          {proofStrip.map((item) => (
            <span key={item} className="rounded-md bg-stone-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
              {item}
            </span>
          ))}
        </div>
      </section>

      <Section
        eyebrow="Executive Summary"
        title="Senior research leadership for complex organizations and high-stakes digital products."
        intro="Philip brings 18+ years of research, design strategy, operations, and consulting experience across healthcare, telecom, fintech, ecommerce, SaaS, and enterprise digital products. His work helps teams make better decisions, build stronger customer experiences, and scale research maturity."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.value} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-3xl font-semibold text-slate-950">{metric.value}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{metric.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Impact Dashboard" title="Evidence of research leadership, operational maturity, and business outcomes." tone="white">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {impactDashboard.map((item) => (
            <div key={item.value} className="rounded-lg border border-slate-200 bg-stone-50 p-6 shadow-sm">
              <p className="text-3xl font-semibold text-slate-950">{item.value}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Why Philip"
        title="A senior research leader who connects customer evidence to organizational decisions."
        intro="The differentiator is not only research craft. It is the ability to operate across strategy, governance, team development, executive communication, and measurable business value."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyPhilip.map((item) => (
            <div key={item} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-base font-semibold text-slate-950">{item}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="What Makes This Different"
        title="A research leadership platform, not a generic UX research portfolio."
        tone="white"
      >
        <div className="grid gap-4 md:grid-cols-5">
          {differentiatedLeadership.map((item) => (
            <div key={item.common} className="rounded-lg border border-slate-200 bg-stone-50 p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{item.common}</p>
              <p className="mt-3 text-lg font-semibold text-slate-950">{item.philip}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Operating Model"
        title="From business question to product outcome."
        intro="A practical leadership model for making research useful before, during, and after the study."
        tone="white"
      >
        <div className="grid gap-3 lg:grid-cols-5">
          {operatingModel.map((item, index) => (
            <div key={item.step} className="relative rounded-lg border border-slate-200 bg-stone-50 p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Step {index + 1}</p>
              <h3 className="mt-3 text-lg font-semibold text-slate-950">{item.step}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
        <Link to="/framework" className="mt-8 inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
          View the full framework <ArrowRight size={17} />
        </Link>
      </Section>

      <Section
        eyebrow="Leadership Scorecards"
        title="Diagnostic tools that make the site useful, not just impressive."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {leadershipScorecards.map((scorecard) => (
            <Link key={scorecard.title} to={scorecard.path} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <h3 className="text-lg font-semibold text-slate-950">{scorecard.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{scorecard.signal}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-800">
                Explore <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="Areas of Expertise" title="Research strategy, operations, and influence that travel from insight to action.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item) => (
            <ExpertiseCard key={item.title} {...item} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Leadership Approach"
        title="A research leadership model built for executive decisions and complex organizations."
        intro="Philip’s approach is designed for environments where insight has to travel across teams, constraints, priorities, and leadership expectations."
        tone="white"
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {leadershipPrinciples.map((principle) => (
            <div key={principle.title} className="rounded-lg border border-slate-200 bg-stone-50 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-950">{principle.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{principle.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Skills Matrix" title="Senior capability across research leadership, operations, methods, and specialized domains.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {skillsMatrix.map((group) => (
            <div key={group.group} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-950">{group.group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="rounded-md bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-900">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Featured Experience" title="A career spanning research leadership, practice building, and measurable product outcomes.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {featuredExperience.map(({ label, detail, icon: Icon }) => (
            <div key={label} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <Icon className="text-teal-800" size={24} />
              <h3 className="mt-4 text-lg font-semibold text-slate-950">{label}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{detail}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Services" title="Consulting focus for teams that need senior research judgment." intro="Available for advisory, fractional leadership, research strategy, ResearchOps, healthcare experience research, AI experience research, training, and targeted mixed-method engagements.">
        <div className="flex flex-wrap gap-3">
          <Link to="/services" className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            Explore Services <ArrowRight size={17} />
          </Link>
          <Link to="/for-executives" className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
            For Executives <ArrowRight size={17} />
          </Link>
          <Link to="/confidential-portfolio" className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
            Confidential Examples <ArrowRight size={17} />
          </Link>
        </div>
      </Section>

      <Section
        eyebrow="Where Research Breaks Down"
        title="Common failure modes and how senior research leadership addresses them."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {failureModes.map((item) => (
            <article key={item.issue} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-950">{item.issue}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.response}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Focused Landing Pages" title="Choose the angle that matches your need." tone="white">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industryLandingPages.map((page) => (
            <Link key={page.slug} to={`/solutions/${page.slug}`} className="rounded-lg border border-slate-200 bg-stone-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <h3 className="text-lg font-semibold text-slate-950">{page.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{page.problem}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-800">
                View focus area <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="Authority Signals" title="A platform for writing, strategic frameworks, and advisory conversations.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {authoritySignals.map((item) => (
            <div key={item} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold leading-6 text-slate-800">{item}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Testimonials" title="Signals of trust, influence, and leadership range." tone="white">
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.quote} className="rounded-lg border border-slate-200 bg-stone-50 p-6 shadow-sm">
              <blockquote className="text-base leading-7 text-slate-800">“{testimonial.quote}”</blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-teal-800">{testimonial.attribution}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section eyebrow="Writing / Insights" title="Recent thinking on research careers, AI, operations, and executive influence.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 3).map((article) => (
            <ArticleCard key={article.title} {...article} />
          ))}
        </div>
      </Section>

      <CTA />
    </>
  );
}
