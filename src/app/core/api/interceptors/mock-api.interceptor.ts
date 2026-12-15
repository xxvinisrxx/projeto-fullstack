import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { delay, dematerialize, materialize, of, throwError } from 'rxjs';
import { API_CONFIG } from '../api.config';
import { MockHttpError, resolveMockRoute } from '../mocks/mock-router';
import { MOCK_ROUTES } from '../mocks/mock-routes';

/** Answers API requests with the static mocks, simulating network latency. */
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
    const body = match.handler({ params: match.params, query: req.params, body: req.body });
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
