import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

type IconType = React.ComponentType<{ size?: number; className?: string }>;

export function ExpertiseCard({ title, text, icon: Icon }: { title: string; text: string; icon: IconType }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="grid h-11 w-11 place-items-center rounded-md bg-teal-50 text-teal-800">
        <Icon size={21} />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-slate-950">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
    </article>
  );
}

export function ExperienceCard({
  company,
  role,
  focus,
  bullets,
  impact,
}: {
  company: string;
  role: string;
  focus: string;
  bullets: string[];
  impact?: string[];
}) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-slate-950">{company}</h3>
          <p className="mt-1 font-medium text-teal-800">{role}</p>
        </div>
        <span className="w-fit rounded-md bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">Leadership</span>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600">{focus}</p>
      <ul className="mt-5 space-y-3">
        {bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3 text-sm leading-6 text-slate-700">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      {impact && (
        <div className="mt-6 rounded-lg bg-slate-50 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Selected Impact</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {impact.map((item) => (
              <p key={item} className="rounded-md border border-slate-200 bg-white p-3 text-sm leading-6 text-slate-700">
                {item}
              </p>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

export function CaseStudyCard({
  title,
  summary,
  role,
  challenge,
  approach,
  impact,
  methods,
  stakeholders,
  outcomes,
  slug,
}: {
  title: string;
  slug?: string;
  summary?: string;
  role?: string;
  challenge: string;
  approach: string;
  impact: string;
  methods?: string[];
  stakeholders?: string[];
  outcomes?: string[];
}) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-950">{title}</h3>
      {summary && <p className="mt-3 text-sm leading-6 text-slate-600">{summary}</p>}
      {role && <p className="mt-4 rounded-md bg-teal-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-800">{role}</p>}
      <dl className="mt-5 space-y-4 text-sm leading-6">
        <div>
          <dt className="font-semibold text-slate-950">Challenge</dt>
          <dd className="mt-1 text-slate-600">{challenge}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-950">Approach</dt>
          <dd className="mt-1 text-slate-600">{approach}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-950">Impact</dt>
          <dd className="mt-1 text-slate-600">{impact}</dd>
        </div>
      </dl>
      {(methods || stakeholders || outcomes) && (
        <div className="mt-6 grid gap-4 border-t border-slate-200 pt-5">
          {methods && <MiniList title="Methods" items={methods} />}
          {stakeholders && <MiniList title="Stakeholders" items={stakeholders} />}
          {outcomes && <MiniList title="Outcomes" items={outcomes} />}
        </div>
      )}
      <Link to={slug ? `/case-studies/${slug}` : '/case-studies'} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-800">
        Read more <ArrowRight size={16} />
      </Link>
    </article>
  );
}

function MiniList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{title}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ArticleCard({ title, description, category, slug }: { title: string; description: string; category: string; slug?: string }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">{category}</p>
      <h3 className="mt-3 text-xl font-semibold text-slate-950">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
      <Link to={slug ? `/writing/${slug}` : '/writing'} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-800">
        Read insight <ArrowRight size={16} />
      </Link>
    </article>
  );
}
