import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import LandingPage from '../pages/LandingPage';

vi.mock('../components/landing/Hero3DPreview', () => ({
  default: () => <div data-testid="hero-3d-preview">3D Preview</div>,
}));

describe('AlgoVerse 3D Client Phase 1', () => {
  it('renders LandingPage with hero heading and 12 DSA categories', () => {
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );
    expect(screen.getByText(/Understand Algorithms in/i)).toBeInTheDocument();
    expect(screen.getByText(/Explore 12 DSA Categories/i)).toBeInTheDocument();
    expect(screen.getByTestId('hero-3d-preview')).toBeInTheDocument();
  });

  it('validates email on LoginPage before submitting', () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'invalid-email' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/valid email address/i);
  });
});
