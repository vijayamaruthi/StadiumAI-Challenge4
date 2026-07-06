import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('StadiumAI rendered experience', () => {
  it('renders the competition-aligned homepage content', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'StadiumAI' })).toBeInTheDocument();
    expect(screen.getAllByText(/Solves crowd routing/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Intent detection/i)).toBeInTheDocument();
  });

  it('switches language to Hindi with working controls', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'हिन्दी' }));

    expect(screen.getByText(/सुरक्षित और तेज स्टेडियम संचालन/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/निकास, भीड़, मेडिकल मदद/i)).toBeInTheDocument();
  });

  it('lets a judge trigger emergency drill and acknowledge it', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Run emergency drill/i }));
    expect(screen.getByText(/Emergency drill active/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Acknowledge alerts/i }));
    expect(screen.queryByText(/Emergency drill active/i)).not.toBeInTheDocument();
  });

  it('responds to assistant chat with real intent output', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByPlaceholderText(/Ask about exits, crowds/i), 'Where is the nearest exit?');
    await user.click(screen.getByRole('button', { name: 'Send' }));

    expect(await screen.findByText(/Intent: navigation/i)).toBeInTheDocument();
    expect(screen.getByText(/Built safe indoor navigation/i)).toBeInTheDocument();
  });

  it('selects map zones using keyboard-accessible buttons', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Gate A 28% crowd/i }));

    expect(screen.getAllByText('Gate A').length).toBeGreaterThan(0);
    expect(screen.getByText(/28% capacity/i)).toBeInTheDocument();
  });
});
