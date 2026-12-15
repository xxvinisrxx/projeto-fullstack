import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { map } from 'rxjs';
import { PartnerService } from '../../../../core/partners/partner.service';
import { SiteContentService } from '../../../../core/site-content/site-content.service';
import { PartnerMap } from '../../../../shared/components/partner-map/partner-map';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';
import { toLoadState } from '../../../../shared/rxjs/load-state';
import { whatsappLink } from '../../../../shared/utils/whatsapp-link';

const WHATSAPP_MESSAGE = 'Olá, VySweets! Tenho interesse em ser parceiro e revender os pudins.';

@Component({
  imports: [AsyncPipe, PartnerMap, SectionHeader],
  selector: 'app-partners-page',
  styleUrl: './partners-page.scss',
  templateUrl: './partners-page.html',
})
export class PartnersPage {
  protected readonly partners$ = inject(PartnerService).partners$.pipe(toLoadState());
  protected readonly contact$ = inject(SiteContentService).content$.pipe(
    map((content) => ({
      phone: content.phone,
      email: content.email,
      tel: `tel:+55${content.phone.replace(/\D/g, '')}`,
      whatsapp: whatsappLink(content.phone, WHATSAPP_MESSAGE),
    })),
  );
  protected readonly benefits = [
    { title: 'Preço especial', text: 'Condições exclusivas para revenda e compras recorrentes.' },
    { title: 'Entregas programadas', text: 'Pudins sempre frescos no dia combinado.' },
    { title: 'Divulgação', text: 'Seu estabelecimento aparece no nosso mapa de parceiros.' },
  ];
}
