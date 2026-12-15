import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContent } from '../../../../core/site-content/site-content.model';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';
import { whatsappLink } from '../../../../shared/utils/whatsapp-link';

@Component({
  imports: [RouterLink, SectionHeader],
  selector: 'app-home-contact',
  template: `
    <section class="home-section home-section--alt">
      <div class="container">
        <app-section-header title="Fale com a gente" subtitle="Encomendas, dúvidas e sugestões" />
        <div class="home-contact">
          <a class="btn home-contact__whatsapp" [href]="whatsapp()" target="_blank" rel="noopener">
            WhatsApp
          </a>
          <a [href]="'mailto:' + content().email">{{ content().email }}</a>
          @if (content().instagram) {
            <span>{{ content().instagram }}</span>
          }
          <a class="btn btn--outline" routerLink="/contato">Enviar mensagem</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .home-contact {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 1rem 1.5rem;
      font-weight: 600;
    }

    .home-contact a:not(.btn) {
      color: inherit;
    }

    .home-contact__whatsapp {
      background: #25d366;
    }
  `,
})
export class HomeContact {
  readonly content = input.required<SiteContent>();
  protected readonly whatsapp = computed(() =>
    whatsappLink(this.content().phone, 'Olá, VySweets! Gostaria de fazer uma encomenda.'),
  );
}
