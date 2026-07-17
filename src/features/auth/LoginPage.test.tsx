import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../../App';

function renderApp(initialEntries: string[] = ['/login']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <App />
    </MemoryRouter>
  );
}

describe('LoginPage', () => {
  it('renders login form content', () => {
    renderApp();

    expect(screen.getByRole('heading', { name: /sign in to your account/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /forgot password/i })).toHaveAttribute('href', '/forgot-password');
    expect(screen.getByRole('link', { name: /sign up/i })).toHaveAttribute('href', '/signup');
  });

  it('shows validation errors for invalid submissions', async () => {
    const user = userEvent.setup();

    renderApp();

    await user.click(screen.getByRole('button', { name: /login/i }));

    expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/password must be at least 8 characters/i)).toBeInTheDocument();
  });

  it('redirects to dashboard after successful login', async () => {
    const user = userEvent.setup();

    renderApp();

    await user.type(screen.getByLabelText(/email address/i), 'person@example.com');
    await user.type(screen.getByLabelText(/^password$/i), 'password123');
    await user.click(screen.getByRole('button', { name: /login/i }));

    expect(screen.getByRole('heading', { name: /welcome to the dashboard/i })).toBeInTheDocument();
  });

  it('redirects unauthenticated users away from dashboard', () => {
    renderApp(['/dashboard']);

    expect(screen.getByRole('heading', { name: /sign in to your account/i })).toBeInTheDocument();
  });
});
