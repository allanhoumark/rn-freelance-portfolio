import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProjectCard } from '../ProjectCard';

describe('ProjectCard', () => {
  it('renders title and tech badges', () => {
    render(
      <ProjectCard
        title="Test Project"
        description="Desc"
        tech={['React Native', 'Expo']}
      />
    );
    expect(screen.getByText('Test Project')).toBeInTheDocument();
    expect(screen.getByText('React Native')).toBeInTheDocument();
    expect(screen.getByText('Expo')).toBeInTheDocument();
  });
});
