import { ApiConfig } from '../app/core/api/api.config';

export const environment: { api: ApiConfig } = {
  api: {
    baseUrl: '/api',
    // Set to false when the real backend is available.
    useMocks: true,
    mockDelayMs: 400,
  },
};
