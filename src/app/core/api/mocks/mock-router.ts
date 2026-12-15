import { HttpParams } from '@angular/common/http';

export interface MockRequest {
  params: Record<string, string>;
  query: HttpParams;
  body: unknown;
}

export interface MockRoute {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  /** Path relative to the API base URL, e.g. `/products/:slug`. */
  path: string;
  handler: (request: MockRequest) => unknown;
}

export class MockHttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export function resolveMockRoute(
  routes: readonly MockRoute[],
  method: string,
  path: string,
): { handler: MockRoute['handler']; params: Record<string, string> } | null {
  const segments = path.split('/').filter(Boolean);

  for (const route of routes) {
    if (route.method !== method) continue;
    const routeSegments = route.path.split('/').filter(Boolean);
    if (routeSegments.length !== segments.length) continue;

    const params: Record<string, string> = {};
    const matches = routeSegments.every((segment, index) => {
      if (segment.startsWith(':')) {
        params[segment.slice(1)] = decodeURIComponent(segments[index]);
        return true;
      }
      return segment === segments[index];
    });

    if (matches) {
      return { handler: route.handler, params };
    }
  }
  return null;
}
