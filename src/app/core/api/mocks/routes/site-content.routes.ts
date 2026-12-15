import { SiteContent } from '../../../site-content/site-content.model';
import { SITE_CONTENT_MOCK } from '../data/site-content.mock';
import { readDatabase, updateDatabase } from '../mock-database';
import { MockRoute } from '../mock-router';

export const SITE_CONTENT_MOCK_ROUTES: MockRoute[] = [
  {
    method: 'GET',
    path: '/site-content',
    // Fills fields added after the content was first saved in localStorage.
    handler: (): SiteContent => {
      const stored = readDatabase().siteContent;
      return {
        ...SITE_CONTENT_MOCK,
        ...stored,
        homeSections: { ...SITE_CONTENT_MOCK.homeSections, ...stored.homeSections },
      };
    },
  },
  {
    method: 'PUT',
    path: '/site-content',
    permission: 'content:manage',
    handler: ({ body }) =>
      updateDatabase((db) => {
        db.siteContent = body as SiteContent;
        return db.siteContent;
      }),
  },
];
