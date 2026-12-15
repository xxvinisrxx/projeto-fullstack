import { ContactMessage, StoredContactMessage } from '../../../contact/contact.model';
import { readDatabase, updateDatabase } from '../mock-database';
import { MockHttpError, MockRoute } from '../mock-router';

export const CONTACT_MOCK_ROUTES: MockRoute[] = [
  {
    method: 'POST',
    path: '/contact-messages',
    handler: ({ body }) =>
      updateDatabase((db) => {
        const message = body as ContactMessage;
        if (!message.email) throw new MockHttpError(400, 'E-mail obrigatório.');
        const stored: StoredContactMessage = {
          ...message,
          id: crypto.randomUUID(),
          receivedAt: new Date().toISOString(),
          read: false,
        };
        db.messages.push(stored);
        return { id: stored.id, receivedAt: stored.receivedAt };
      }),
  },
  {
    method: 'GET',
    path: '/contact-messages',
    permission: 'messages:manage',
    handler: () => [...readDatabase().messages].reverse(),
  },
  {
    method: 'PUT',
    path: '/contact-messages/:id/read',
    permission: 'messages:manage',
    handler: ({ params }) =>
      updateDatabase((db) => {
        const message = db.messages.find((item) => item.id === params['id']);
        if (!message) throw new MockHttpError(404, 'Mensagem não encontrada.');
        message.read = true;
        return message;
      }),
  },
  {
    method: 'DELETE',
    path: '/contact-messages/:id',
    permission: 'messages:manage',
    handler: ({ params }) =>
      updateDatabase((db) => {
        db.messages = db.messages.filter((item) => item.id !== params['id']);
        return null;
      }),
  },
];
