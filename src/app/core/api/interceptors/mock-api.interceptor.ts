import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { delay, dematerialize, materialize, of, throwError } from 'rxjs';
import { API_CONFIG } from '../api.config';
import { readDatabase } from '../mocks/mock-database';
import { MockHttpError, resolveMockRoute } from '../mocks/mock-router';
import { MOCK_ROUTES } from '../mocks/mock-routes';
import { readMockToken } from '../mocks/mock-token';

/** Answers API requests with the mock backend, simulating latency and permission checks. */
export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  const { baseUrl, mockDelayMs } = inject(API_CONFIG);
  if (!req.url.startsWith(baseUrl)) {
    return next(req);
  }

  const path = req.url.slice(baseUrl.length).split('?')[0];
  const match = resolveMockRoute(MOCK_ROUTES, req.method, path);

  try {
    if (!match) {
      throw new MockHttpError(404, `Rota ${req.method} ${path} não encontrada.`);
    }
    const email = readMockToken(req.headers.get('Authorization'));
    const user = email ? (readDatabase().users.find((item) => item.email === email) ?? null) : null;
    const { permission } = match.route;
    if (permission && !user) {
      throw new MockHttpError(401, 'Sessão expirada. Faça login novamente.');
    }
    if (permission && !user?.permissions.includes(permission)) {
      throw new MockHttpError(403, 'Você não tem permissão para esta ação.');
    }

    const body = match.route.handler({
      params: match.params,
      query: req.params,
      body: req.body,
      user,
    });
    return of(new HttpResponse({ status: 200, url: req.url, body: structuredClone(body) })).pipe(
      delay(mockDelayMs),
    );
  } catch (error) {
    if (!(error instanceof MockHttpError)) {
      throw error;
    }
    const response = new HttpErrorResponse({
      status: error.status,
      url: req.url,
      error: { message: error.message },
    });
    // materialize/dematerialize lets `delay` also apply to the error notification.
    return throwError(() => response).pipe(materialize(), delay(mockDelayMs), dematerialize());
  }
};
