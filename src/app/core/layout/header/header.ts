import { AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartStore } from '../../cart/cart.store';

interface NavLink {
  label: string;
  path: string;
  exact?: boolean;
}

@Component({
  imports: [AsyncPipe, RouterLink, RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  protected readonly cartCount$ = inject(CartStore).count$;

  protected readonly menuOpen = signal(false);
  protected readonly links: NavLink[] = [
    { label: 'Início', path: '/', exact: true },
    { label: 'Sobre', path: '/sobre' },
    { label: 'Cardápio', path: '/cardapio' },
    { label: 'Parceiros', path: '/parceiros' },
    { label: 'Contato', path: '/contato' },
  ];

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
