import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ContactForm } from '../ContactForm';

describe('ContactForm (mailto)', () => {
  it('renders mailto link with subject', () => {
    render(<ContactForm mode="mailto" email="test@example.com" />);
    const link = screen.getByRole('link', { name: /email me/i });
    expect(link).toHaveAttribute('href', expect.stringContaining('mailto:test@example.com'));
    expect(link).toHaveAttribute('href', expect.stringContaining('subject='));
  });
});
