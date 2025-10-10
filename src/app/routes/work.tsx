import { Section } from '../components/Section';
import { projects } from '../lib/projects';
import { ProjectCard } from '../components/ProjectCard';

export function Component() {
  return (
    <Section title="Portfolio" subtitle="Selected projects and case studies">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </Section>
  );
}

export const meta = () => [{ title: 'Work — Your Name' }];
