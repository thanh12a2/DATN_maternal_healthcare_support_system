import { beforeEach, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AuthSessionProvider, useAuthSession } from './AuthSessionProvider';

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
  window.history.replaceState({}, '', '/login');
});

it('stores an admin login under the admin session key from a public login path', async () => {
  const session = {
    accessToken: 'admin-access',
    refreshToken: 'admin-refresh',
    tokenType: 'Bearer',
    expiresIn: 900,
    user: { userId: 'admin-2', email: 'admin@example.com', role: 'ADMIN' },
  };
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(
    JSON.stringify(session),
    { status: 200, headers: { 'Content-Type': 'application/json' } },
  )));

  function LoginProbe() {
    const auth = useAuthSession();
    return <button onClick={() => void auth.signIn({ email: session.user.email, password: 'Password123!' }, true)}>Login</button>;
  }

  render(<AuthSessionProvider><LoginProbe /></AuthSessionProvider>);
  fireEvent.click(screen.getByRole('button', { name: 'Login' }));

  await waitFor(() => expect(JSON.parse(window.localStorage.getItem('an-tam-admin-session') ?? 'null')?.user.userId).toBe('admin-2'));
  expect(window.localStorage.getItem('an-tam-auth-session')).toBeNull();
});

it('clears the account chatbot session and revokes it on logout', async () => {
  const session = {
    accessToken: 'patient-access',
    refreshToken: 'patient-refresh',
    tokenType: 'Bearer',
    expiresIn: 900,
    user: { userId: 'patient-1', email: 'patient@example.com', role: 'PATIENT' },
  };
  window.sessionStorage.setItem('an-tam-chat:patient-1', JSON.stringify({
    conversationId: 'chat-session-1',
  }));
  const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.endsWith('/auth/login')) {
      return new Response(JSON.stringify(session), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (url.endsWith('/auth/logout')) return new Response(null, { status: 204 });
    if (url.endsWith('/api/chat/sessions/chat-session-1')) return new Response(null, { status: 200 });
    throw new Error(`Unexpected request: ${url}`);
  });
  vi.stubGlobal('fetch', fetchMock);

  function SessionProbe() {
    const auth = useAuthSession();
    return <>
      <button onClick={() => void auth.signIn({ email: session.user.email, password: 'Password123!' }, false)}>Login patient</button>
      <button onClick={() => void auth.signOut()}>Logout patient</button>
      <span>{auth.status}</span>
    </>;
  }

  render(<AuthSessionProvider><SessionProbe /></AuthSessionProvider>);
  fireEvent.click(screen.getByRole('button', { name: 'Login patient' }));
  await screen.findByText('authenticated');
  fireEvent.click(screen.getByRole('button', { name: 'Logout patient' }));
  await screen.findByText('anonymous');

  await waitFor(() => expect(fetchMock).toHaveBeenCalledWith(
    expect.stringContaining('/api/chat/sessions/chat-session-1'),
    expect.objectContaining({
      method: 'DELETE',
      headers: expect.objectContaining({ Authorization: 'Bearer patient-access' }),
    }),
  ));
  expect(fetchMock).toHaveBeenCalledWith(
    expect.stringContaining('/auth/logout'),
    expect.objectContaining({ body: JSON.stringify({ refreshToken: 'patient-refresh' }) }),
  );
  expect(window.sessionStorage.getItem('an-tam-chat:patient-1')).toBeNull();
  expect(window.sessionStorage.getItem('an-tam-auth-session')).toBeNull();
  expect(window.localStorage.getItem('an-tam-auth-session')).toBeNull();
});
