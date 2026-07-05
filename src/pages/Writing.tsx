import { useMemo } from 'react';
import { ArrowRight, BookOpenText, CalendarDays, Mail, Network } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CTA } from '../components/CTA';
import { Section } from '../components/Section';
import { articles } from '../data/site';
import { usePageMeta } from '../utils/meta';

export function Writing() {
  const { slug } = useParams();
  const activeArticle = useMemo(
    () => articles.find((article) => article.slug === slug) ?? articles[0],
    [slug],
  );

  usePageMeta(
    `${activeArticle.title} | Philip Burgess Insights`,
    activeArticle.description,
  );

  return (
    <>
      <Section
        eyebrow="Writing / Insights"
        title="Practical perspectives on research leadership, AI, ResearchOps, and organizational influence."
        intro="Long-form draft articles are available below so visitors can read the complete thinking directly on the site."
      >
        <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr]">
          <aside className="h-fit rounded-lg border border-slate-200 bg-white p-3 shadow-sm lg:sticky lg:top-28">
            <div className="px-3 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Article Library</p>
            </div>
            <div className="grid gap-2" role="tablist" aria-label="Writing and insights articles">
              {articles.map((article) => {
                const isActive = article.title === activeArticle.title;

                return (
                  <Link
                    key={article.title}
                    to={`/writing/${article.slug}`}
                    role="tab"
                    aria-selected={isActive}
                    className={`rounded-md p-4 text-left transition ${
                      isActive ? 'bg-slate-950 text-white shadow-sm' : 'bg-stone-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <span className={`block text-xs font-semibold uppercase tracking-[0.16em] ${isActive ? 'text-teal-300' : 'text-teal-700'}`}>
                      {article.category}
                    </span>
                    <span className="mt-2 block text-base font-semibold">{article.title}</span>
                    <span className={`mt-2 block text-sm leading-6 ${isActive ? 'text-slate-300' : 'text-slate-600'}`}>{article.description}</span>
                  </Link>
                );
              })}
            </div>
          </aside>

          <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-md bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-teal-800">
                {activeArticle.category}
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-500">
                <BookOpenText size={16} /> {activeArticle.readTime}
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-500">
                <CalendarDays size={16} /> Published {activeArticle.published}
              </span>
              <span className="text-sm font-medium text-slate-500">Updated {activeArticle.updated}</span>
            </div>
            <h1 className="mt-5 text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">{activeArticle.title}</h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">{activeArticle.description}</p>

            <div className="mt-8 rounded-lg border border-slate-200 bg-stone-50 p-5">
              <div className="flex items-center gap-3">
                <Network className="text-teal-800" size={22} />
                <h2 className="text-lg font-semibold text-slate-950">Insight-to-Impact Framework</h2>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-4">
                {activeArticle.sections.map((section, index) => (
                  <div key={section.heading} className="rounded-md border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Step {index + 1}</p>
                    <p className="mt-2 text-sm font-semibold leading-6 text-slate-900">{section.heading}</p>
                  </div>
                ))}
              </div>
              <Link to="/framework" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-800">
                View the full Insight-to-Impact system <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-8 space-y-9">
              {activeArticle.sections.map((section) => (
                <section key={section.heading} className="border-t border-slate-200 pt-7">
                  <h2 className="text-2xl font-semibold tracking-normal text-slate-950">{section.heading}</h2>
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-base leading-8 text-slate-700">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-10 rounded-lg bg-slate-950 p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-300">Related Offer</p>
              <p className="mt-3 text-xl font-semibold">{activeArticle.relatedService}</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Related proof point: {activeArticle.relatedCaseStudy}. Use this article as a starting point for a focused advisory conversation.
              </p>
              <a href="mailto:phil@philipburgess.net" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-300">
                Discuss the topic <ArrowRight size={16} />
              </a>
            </div>
          </article>
        </div>
      </Section>

      <Section
        eyebrow="Insight Updates"
        title="Get future thinking on research leadership, ResearchOps, AI, and executive influence."
        intro="A lightweight signup turns the writing section into a relationship-building channel for recruiters, clients, partners, and product leaders."
        tone="white"
      >
        <form className="grid gap-4 rounded-lg border border-slate-200 bg-stone-50 p-5 md:grid-cols-[1fr_auto]">
          <label className="grid gap-2 text-sm font-semibold text-slate-800">
            Email
            <input
              className="rounded-md border border-slate-300 bg-white px-4 py-3 font-normal outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
              type="email"
              name="email"
              placeholder="you@example.com"
            />
          </label>
          <button type="button" className="inline-flex h-fit items-center justify-center gap-2 self-end rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            <Mail size={17} /> Request Updates
          </button>
        </form>
      </Section>
      <CTA />
    </>
  );
}
