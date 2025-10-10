import { Section } from '../components/Section';

export function Component() {
  return (
    <Section title="About" subtitle="Freelance React Native Developer — Your Name">
      <div className="prose max-w-none">
        <p>
          I help teams ship fast, reliable React Native apps. I care about clean architecture, great DX,
          and delivering business impact. I’ve worked across MVPs and large-scale apps, from greenfield to
          performance refactors.
        </p>
        <h3>Skills</h3>
        <ul>
          <li>React Native, TypeScript, Expo</li>
          <li>React Navigation, Reanimated</li>
          <li>Zustand/Redux, React Query</li>
          <li>GraphQL/REST, Firebase</li>
          <li>Native Modules, Fastlane, EAS</li>
          <li>CI/CD, Testing, Crash/Perf Monitoring</li>
        </ul>
      </div>
    </Section>
  );
}

export const meta = () => [{ title: 'About — Your Name' }];
