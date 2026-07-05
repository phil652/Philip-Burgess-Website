import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Section } from '../components/Section';
import { assessmentQuestions, maturityModel } from '../data/site';
import { usePageMeta } from '../utils/meta';

export function ResearchOpsAssessment() {
  const [answers, setAnswers] = useState<boolean[]>(assessmentQuestions.map(() => false));
  const score = answers.filter(Boolean).length;
  const result = useMemo(() => {
    if (score <= 1) return maturityModel[0];
    if (score <= 2) return maturityModel[1];
    if (score <= 4) return maturityModel[2];
    return maturityModel[3];
  }, [score]);

  usePageMeta(
    'ResearchOps Assessment | Philip Burgess',
    'A quick interactive ResearchOps maturity assessment for teams evaluating research intake, governance, insight reuse, AI workflows, and executive impact.',
  );

  return (
    <Section
      eyebrow="Interactive Assessment"
      title="How mature is your ResearchOps system?"
      intro="Check the statements that are true today. The result gives a quick maturity signal and a practical conversation starter."
    >
      <div className="grid gap-8 lg:grid-cols-[0.62fr_0.38fr]">
        <div className="grid gap-3">
          {assessmentQuestions.map((question, index) => (
            <label key={question} className="flex cursor-pointer gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <input
                type="checkbox"
                checked={answers[index]}
                onChange={(event) => {
                  const next = [...answers];
                  next[index] = event.target.checked;
                  setAnswers(next);
                }}
                className="mt-1 h-4 w-4 accent-teal-700"
              />
              <span className="text-sm leading-6 text-slate-700">{question}</span>
            </label>
          ))}
        </div>

        <aside className="h-fit rounded-lg bg-slate-950 p-6 text-white shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-300">Your Result</p>
          <p className="mt-4 text-4xl font-semibold">{score}/5</p>
          <h2 className="mt-4 text-2xl font-semibold">{result.title}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">{result.text}</p>
          <div className="mt-5 flex gap-3 rounded-md bg-white/8 p-3">
            <CheckCircle2 className="mt-0.5 shrink-0 text-teal-300" size={18} />
            <p className="text-sm leading-6 text-slate-200">Use this result to scope a ResearchOps assessment, governance review, or 90-day operating roadmap.</p>
          </div>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-md bg-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300">
            Book a ResearchOps assessment <ArrowRight size={17} />
          </Link>
        </aside>
      </div>
    </Section>
  );
}
