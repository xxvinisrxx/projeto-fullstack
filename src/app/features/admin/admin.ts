import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Permission } from '../../core/auth/auth.model';
import { AuthService } from '../../core/auth/auth.service';

interface AdminTab {
  label: string;
  path: string;
  permission?: Permission;
}

const TABS: AdminTab[] = [
  { label: 'Visão geral', path: 'painel' },
  { label: 'Encomendas', path: 'encomendas', permission: 'orders:manage' },
  { label: 'Produtos', path: 'produtos', permission: 'products:manage' },
  { label: 'Mensagens', path: 'mensagens', permission: 'messages:manage' },
  { label: 'Parceiros', path: 'parceiros', permission: 'partners:manage' },
  { label: 'Conteúdo do site', path: 'conteudo', permission: 'content:manage' },
];

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-admin',
  styleUrl: './admin.scss',
  templateUrl: './admin.html',
})
export class Admin {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly tabs = computed(() => {
    this.auth.user();
    return TABS.filter((tab) => !tab.permission || this.auth.hasPermissions([tab.permission]));
  });

  protected logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/admin/login');
  }
}
