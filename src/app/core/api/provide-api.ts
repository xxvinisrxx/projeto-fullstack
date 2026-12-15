import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { API_CONFIG, ApiConfig } from './api.config';
import { httpErrorInterceptor } from './interceptors/http-error.interceptor';
import { mockApiInterceptor } from './interceptors/mock-api.interceptor';

/** Registers HttpClient, the API config and interceptors (mock backend when `useMocks` is on). */
export function provideApi(config: ApiConfig): EnvironmentProviders {
  const interceptors = config.useMocks
    ? [httpErrorInterceptor, mockApiInterceptor]
    : [httpErrorInterceptor];

  return makeEnvironmentProviders([
    { provide: API_CONFIG, useValue: config },
    provideHttpClient(withFetch(), withInterceptors(interceptors)),
  ]);
}
