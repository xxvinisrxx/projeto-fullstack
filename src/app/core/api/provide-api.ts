import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { API_CONFIG, ApiConfig } from './api.config';
import { authTokenInterceptor } from './interceptors/auth-token.interceptor';
import { httpErrorInterceptor } from './interceptors/http-error.interceptor';
import { mockApiInterceptor } from './interceptors/mock-api.interceptor';

/** Registers HttpClient, the API config and interceptors (mock backend when `useMocks` is on). */
export function provideApi(config: ApiConfig): EnvironmentProviders {
  const interceptors = [authTokenInterceptor, httpErrorInterceptor];
  if (config.useMocks) {
    interceptors.push(mockApiInterceptor);
  }

  return makeEnvironmentProviders([
    { provide: API_CONFIG, useValue: config },
    provideHttpClient(withFetch(), withInterceptors(interceptors)),
  ]);
}
