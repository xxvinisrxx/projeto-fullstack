import { SiteContent } from '../../../site-content/site-content.model';
import { readDatabase, updateDatabase } from '../mock-database';
import { MockRoute } from '../mock-router';

export const SITE_CONTENT_MOCK_ROUTES: MockRoute[] = [
  {
    method: 'GET',
    path: '/site-content',
    handler: () => readDatabase().siteContent,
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
