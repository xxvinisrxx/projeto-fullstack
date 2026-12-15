import { Injectable } from '@angular/core';
import { Product } from './product.model';

// Static catalog until the backend API is available.
const PRODUCTS: Product[] = [
  {
    slug: 'pudim-tradicional',
    name: 'Pudim Tradicional',
    shortDescription: 'A receita clássica de leite condensado com calda de caramelo.',
    description:
      'Nosso carro-chefe: textura lisinha, sem furinhos, com calda de caramelo no ponto certo.',
    price: 45,
    featured: true,
  },
  {
    slug: 'pudim-de-chocolate',
    name: 'Pudim de Chocolate',
    shortDescription: 'Cremoso, feito com chocolate meio amargo.',
    description: 'Para os chocólatras: pudim cremoso com chocolate meio amargo e calda de cacau.',
    price: 52,
    featured: true,
  },
  {
    slug: 'pudim-de-coco',
    name: 'Pudim de Coco',
    shortDescription: 'Leve e perfumado, com coco fresco ralado.',
    description: 'Feito com leite de coco e coco fresco ralado, finalizado com calda de caramelo.',
    price: 48,
    featured: true,
  },
  {
    slug: 'pudim-de-doce-de-leite',
    name: 'Pudim de Doce de Leite',
    shortDescription: 'Doce de leite artesanal em cada colherada.',
    description: 'Base tradicional enriquecida com doce de leite artesanal.',
    price: 55,
    featured: false,
  },
];

@Injectable({ providedIn: 'root' })
export class ProductService {
  getAll(): Product[] {
    return PRODUCTS;
  }

  getFeatured(): Product[] {
    return PRODUCTS.filter((product) => product.featured);
  }

  getBySlug(slug: string): Product | undefined {
    return PRODUCTS.find((product) => product.slug === slug);
  }
}
