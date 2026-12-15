import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PartnerService } from '../../../../core/partners/partner.service';
import { PartnerMap } from '../../../../shared/components/partner-map/partner-map';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';

@Component({
  imports: [AsyncPipe, RouterLink, PartnerMap, SectionHeader],
  selector: 'app-home-partners',
  template: `
    <section class="container home-section">
      <app-section-header title="Onde encontrar" subtitle="Nossos parceiros pela cidade" />
      <app-partner-map class="home-partners__map" [partners]="(partners$ | async) ?? []" />
      <div class="home-section__actions">
        <a class="btn btn--outline" routerLink="/parceiros">Ver parceiros</a>
        <a class="btn" routerLink="/parceiros" fragment="vire-parceiro">Vire nosso parceiro</a>
      </div>
    </section>
  `,
  styles: `
    .home-partners__map {
      height: 360px;
    }
  `,
})
export class HomePartners {
  protected readonly partners$ = inject(PartnerService).partners$;
}
