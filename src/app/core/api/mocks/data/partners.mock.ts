import { Partner } from '../../../partners/partner.model';

export const PARTNERS_MOCK: Partner[] = [
  {
    id: 'p-cafe-aurora',
    name: 'Café Aurora',
    category: 'Cafeteria',
    address: 'Rua Augusta, 1500',
    city: 'São Paulo - SP',
    lat: -23.5587,
    lng: -46.6602,
    instagram: '@cafeaurora',
  },
  {
    id: 'p-emporio-vila',
    name: 'Empório da Vila',
    category: 'Empório',
    address: 'Rua Harmonia, 300',
    city: 'São Paulo - SP',
    lat: -23.5547,
    lng: -46.6893,
  },
  {
    id: 'p-padaria-sol',
    name: 'Padaria Sol Nascente',
    category: 'Padaria',
    address: 'Av. Paes de Barros, 1200',
    city: 'São Paulo - SP',
    lat: -23.5684,
    lng: -46.5876,
    instagram: '@padariasolnascente',
  },
];
