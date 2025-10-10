import { Link } from 'react-router-dom';
import { Section } from '../components/Section';
import { ProjectCard } from '../components/ProjectCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { projects } from '../lib/projects';
import { testimonials } from '../lib/testimonials';

export function Component() {
  return (
    <>
      <Section id="hero" className="pt-20">
        <div className="container-narrow grid gap-8">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            I build high-quality React Native apps — fast, maintainable, and scalable.
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl">
            Freelance React Native Developer — Your Name
          </p>
          <div className="flex gap-4">
            <Link to="/contact" className="btn btn-primary" aria-label="Hire me">
              Hire me
            </Link>
            <a href="#portfolio" className="btn btn-outline" aria-label="See work">
              See work
            </a>
          </div>
        </div>
      </Section>

      <Section id="services" title="Services" subtitle="Everything you need to ship a great RN app.">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            ['App Development', 'From MVP to production with Expo or bare RN.'],
            ['Performance Optimization', 'Reanimated, profiling, and bundle slimming.'],
            ['App Store/Play Store Delivery', 'Fastlane, EAS, signing, and releases.'],
            ['CI/CD', 'Automated tests, builds, and deployments.'],
          ].map(([title, desc]) => (
            <li key={title} className="card p-6">
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm text-gray-600 mt-2">{desc}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="portfolio" title="Selected Work" subtitle="A few recent projects">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
        <div className="mt-6">
          <Link to="/work" className="text-primary-700 hover:text-primary-800 font-medium">
            See all work →
          </Link>
        </div>
      </Section>

      <Section id="testimonials" title="Testimonials">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <p className="text-gray-700 mb-4">
          Det skal være en lille måde at kontakte mig, enten via en lille formular eller bare med e-mail.
        </p>
        <Link to="/contact" className="btn btn-primary">Email me</Link>
      </Section>
    </>
  );
}

export const meta = () => [{ title: 'Freelance React Native Developer — Your Name' }];
