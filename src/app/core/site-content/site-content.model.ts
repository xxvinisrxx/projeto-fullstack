export type HomeSectionKey = 'menu' | 'about' | 'partners' | 'contact';

export type HomeSections = Record<HomeSectionKey, boolean>;

/** Order and labels of the optional sections shown below the hero on the home page. */
export const HOME_SECTIONS: readonly { key: HomeSectionKey; label: string }[] = [
  { key: 'menu', label: 'Cardápio (mais pedidos)' },
  { key: 'about', label: 'Sobre' },
  { key: 'partners', label: 'Parceiros (mapa)' },
  { key: 'contact', label: 'Contato' },
];

export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  aboutText: string;
  phone: string;
  email: string;
  instagram: string;
  homeSections: HomeSections;
}
