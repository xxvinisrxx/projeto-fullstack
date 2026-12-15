import { Partner, PartnerInput } from '../../../partners/partner.model';
import { readDatabase, updateDatabase } from '../mock-database';
import { MockHttpError, MockRoute } from '../mock-router';

function validate(input: PartnerInput): void {
  if (!input.name?.trim()) throw new MockHttpError(400, 'Nome obrigatório.');
  if (!Number.isFinite(input.lat) || !Number.isFinite(input.lng)) {
    throw new MockHttpError(400, 'Selecione a localização no mapa.');
  }
}

export const PARTNERS_MOCK_ROUTES: MockRoute[] = [
  {
    method: 'GET',
    path: '/partners',
    handler: () => readDatabase().partners,
  },
  {
    method: 'POST',
    path: '/partners',
    permission: 'partners:manage',
    handler: ({ body }) =>
      updateDatabase((db) => {
        const input = body as PartnerInput;
        validate(input);
        const partner: Partner = { ...input, id: crypto.randomUUID() };
        db.partners.push(partner);
        return partner;
      }),
  },
  {
    method: 'PUT',
    path: '/partners/:id',
    permission: 'partners:manage',
    handler: ({ params, body }) =>
      updateDatabase((db) => {
        const input = body as PartnerInput;
        validate(input);
        const index = db.partners.findIndex((item) => item.id === params['id']);
        if (index < 0) throw new MockHttpError(404, 'Parceiro não encontrado.');
        db.partners[index] = { ...input, id: params['id'] };
        return db.partners[index];
      }),
  },
  {
    method: 'DELETE',
    path: '/partners/:id',
    permission: 'partners:manage',
    handler: ({ params }) =>
      updateDatabase((db) => {
        db.partners = db.partners.filter((item) => item.id !== params['id']);
        return null;
      }),
  },
];
