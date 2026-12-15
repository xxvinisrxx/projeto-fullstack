import { InjectionToken } from '@angular/core';

export interface ApiConfig {
  baseUrl: string;
  useMocks: boolean;
  mockDelayMs: number;
}

export const API_CONFIG = new InjectionToken<ApiConfig>('API_CONFIG');
