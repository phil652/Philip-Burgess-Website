import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CTA } from '../components/CTA';
import { Section } from '../components/Section';
import {
  clientFit,
  consultingPackages,
  governmentContractingFit,
  governmentContractingServices,
  maturityModel,
  problemsSolved,
  researchOpsBeforeAfter,
  services,
} from '../data/site';
import { usePageMeta } from '../utils/meta';

export function Services() {
  usePageMeta(
    'Services | UX Research Strategy and ResearchOps Consulting',
    'UX research consulting services from Philip Burgess, including research strategy, ResearchOps, government contracting support, healthcare research, AI experience research, and fractional leadership.',
  );

  return (
    <>
      <Section
        eyebrow="Services"
        title="Senior UX research consulting for organizations that need clarity, rigor, and momentum."
        intro="Engagements can support a focused product question, a broader customer experience initiative, or a team that needs fractional research leadership."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <div key={service} className="flex items-start gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <CheckCircle2 className="mt-0.5 shrink-0 text-teal-800" size={22} />
              <div>
                <h3 className="font-semibold text-slate-950">{service}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Practical, senior-level support designed to help teams make better decisions and build stronger experiences.
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Government Contracting"
        title="Government, public sector, and prime-contractor services through Burgess Strategic Solutions LLC."
        intro="For partners evaluating Burgess Strategic Solutions LLC, this personal site provides additional context on Philip’s senior UX research, human-centered design, healthcare, ResearchOps, and strategic consulting capabilities."
        tone="white"
      >
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <article className="rounded-lg border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-300">Partner-ready capability</p>
            <h3 className="mt-4 text-2xl font-semibold">Senior HCD and UX research support for complex public-sector work.</h3>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              Philip can support agencies, prime contractors, subcontracting teams, and business partners that need credible research leadership, customer evidence, and practical operating discipline for government and regulated digital services.
            </p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-md bg-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300">
              Discuss partnership needs <ArrowRight size={17} />
            </Link>
          </article>

          <div className="grid gap-4 sm:grid-cols-2">
            {governmentContractingServices.map((service) => (
              <article key={service.title} className="rounded-lg border border-slate-200 bg-stone-50 p-5 shadow-sm">
                <CheckCircle2 className="text-teal-800" size={22} />
                <h3 className="mt-4 font-semibold text-slate-950">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{service.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-950">Best fit for government and contractor conversations</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {governmentContractingFit.map((fit) => (
              <div key={fit} className="flex gap-3 rounded-md bg-stone-50 p-3">
                <CheckCircle2 className="mt-0.5 shrink-0 text-teal-800" size={18} />
                <p className="text-sm leading-6 text-slate-700">{fit}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Problems I Help Solve"
        title="Business-facing research problems that need senior judgment."
        intro="These are the moments where UX research leadership has to go beyond study execution and shape how the organization learns, decides, and acts."
        tone="white"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {problemsSolved.map((problem) => (
            <div key={problem} className="flex gap-4 rounded-lg border border-slate-200 bg-stone-50 p-5 shadow-sm">
              <CheckCircle2 className="mt-0.5 shrink-0 text-teal-800" size={22} />
              <p className="text-sm leading-6 text-slate-700">{problem}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="ResearchOps Maturity Model"
        title="A simple path from scattered research activity to a strategic insight system."
        intro="This model helps teams see where they are today and what kind of operating system they need next."
      >
        <div className="grid gap-4 lg:grid-cols-4">
          {maturityModel.map((stage) => (
            <article key={stage.stage} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">{stage.stage}</p>
              <h3 className="mt-3 text-xl font-semibold text-slate-950">{stage.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{stage.text}</p>
            </article>
          ))}
        </div>
        <Link to="/researchops-assessment" className="mt-8 inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
          Take the interactive assessment <ArrowRight size={17} />
        </Link>
      </Section>

      <Section
        eyebrow="Before / After"
        title="What ResearchOps changes when it works."
        intro="A simple way to make the value concrete for teams that know research matters but lack the operating system to scale it."
        tone="white"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-lg border border-slate-200 bg-stone-50 p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Before</p>
            <div className="mt-5 grid gap-3">
              {researchOpsBeforeAfter.before.map((item) => (
                <p key={item} className="rounded-md bg-white p-3 text-sm font-medium text-slate-700">{item}</p>
              ))}
            </div>
          </article>
          <article className="rounded-lg border border-teal-200 bg-teal-50 p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-800">After</p>
            <div className="mt-5 grid gap-3">
              {researchOpsBeforeAfter.after.map((item) => (
                <p key={item} className="rounded-md bg-white p-3 text-sm font-semibold text-slate-800">{item}</p>
              ))}
            </div>
          </article>
        </div>
      </Section>

      <Section
        eyebrow="Consulting Packages"
        title="Clear engagement models for teams that need senior research leadership."
        intro="These packages make the consulting side easier to understand, scope, and buy."
        tone="white"
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {consultingPackages.map((item) => (
            <article key={item.title} className="rounded-lg border border-slate-200 bg-stone-50 p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.fit}</p>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {item.deliverables.map((deliverable) => (
                  <div key={deliverable} className="flex gap-3 rounded-md bg-white p-3">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-teal-800" size={18} />
                    <p className="text-sm leading-6 text-slate-700">{deliverable}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Client Fit"
        title="Best fit for organizations that need credible customer evidence and research operating discipline."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {clientFit.map((fit) => (
            <div key={fit} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold leading-6 text-slate-800">{fit}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTA />
    </>
  );
}
