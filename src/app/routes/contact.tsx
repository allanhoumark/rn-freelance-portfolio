import { Section } from '../components/Section';
import { ContactForm } from '../components/ContactForm';

export function Component() {
  return (
    <Section title="Contact" subtitle="Tell me about your project">
      <ContactForm mode="form" />
    </Section>
  );
}

export const meta = () => [{ title: 'Contact — Your Name' }];
