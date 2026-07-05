import { ExperienceCard } from '../components/Cards';
import { CTA } from '../components/CTA';
import { Section } from '../components/Section';
import { experience } from '../data/site';
import { usePageMeta } from '../utils/meta';

export function Experience() {
  usePageMeta(
    'Experience | Philip Burgess',
    'Structured UX research leadership experience for Philip Burgess, including Centene, Nu Skin, Overstock, consulting, and American Express.',
  );

  return (
    <>
      <Section
        eyebrow="Experience"
        title="Research leadership across healthcare, global commerce, fintech, and enterprise product organizations."
        intro="A structured view of senior roles, practice-building work, and evidence-led product influence."
      >
        <div className="space-y-5">
          {experience.map((item) => (
            <ExperienceCard key={item.company} {...item} />
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
