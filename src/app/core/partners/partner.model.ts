export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface Partner extends GeoPoint {
  id: string;
  name: string;
  category: string;
  address: string;
  city: string;
  instagram?: string;
}

export type PartnerInput = Omit<Partner, 'id'>;
