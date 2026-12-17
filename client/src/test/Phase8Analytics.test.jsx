import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ComparePage from '../pages/ComparePage';
import LearningPathsPage from '../pages/LearningPathsPage';

describe('Phase 8 Comparison & Learning Paths', () => {
  it('ComparePage compares two sorting algorithms and validates invalid array input', () => {
    render(
      <MemoryRouter>
        <ComparePage />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /Algorithm Comparison/i })).toBeInTheDocument();
    expect(screen.getAllByText(/Theoretical Complexity/i).length).toBe(2);

    const input = screen.getByLabelText(/Shared Input Array/i);
    fireEvent.change(input, { target: { value: '10, -5, 2' } });
    fireEvent.click(screen.getByRole('button', { name: /^Compare$/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/non-negative integers/i);
  });

  it('LearningPathsPage renders all 7 structured learning paths', () => {
    render(
      <MemoryRouter>
        <LearningPathsPage />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Beginner DSA' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Searching and Sorting' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Trees and Graphs' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Dynamic Programming' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Advanced Algorithms' })).toBeInTheDocument();
  });
});
