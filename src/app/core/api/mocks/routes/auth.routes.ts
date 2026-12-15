import { LoginRequest, Session } from '../../../auth/auth.model';
import { readDatabase } from '../mock-database';
import { MockHttpError, MockRoute } from '../mock-router';
import { createMockToken } from '../mock-token';

export const AUTH_MOCK_ROUTES: MockRoute[] = [
  {
    method: 'POST',
    path: '/auth/login',
    handler: ({ body }): Session => {
      const { email, password } = body as LoginRequest;
      const user = readDatabase().users.find(
        (item) => item.email === email?.trim().toLowerCase() && item.password === password,
      );
      if (!user) throw new MockHttpError(401, 'E-mail ou senha inválidos.');

      const { password: _, ...publicUser } = user;
      return { token: createMockToken(user.email), user: publicUser };
    },
  },
];
