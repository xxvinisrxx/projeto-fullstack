const PREFIX = 'mock-token.';

export function createMockToken(email: string): string {
  return PREFIX + btoa(email);
}

export function readMockToken(authorization: string | null): string | null {
  const token = authorization?.replace(/^Bearer /, '');
  if (!token?.startsWith(PREFIX)) return null;
  try {
    return atob(token.slice(PREFIX.length));
  } catch {
    return null;
  }
}
