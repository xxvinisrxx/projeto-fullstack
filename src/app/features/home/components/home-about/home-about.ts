import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';

@Component({
  imports: [RouterLink, SectionHeader],
  selector: 'app-home-about',
  template: `
    <section class="home-section home-section--alt">
      <div class="container home-about">
        <app-section-header title="Sobre a VySweets" subtitle="Feito em casa, com carinho" />
        <p>{{ text() }}</p>
        <div class="home-section__actions">
          <a class="btn btn--outline" routerLink="/sobre">Conheça nossa história</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .home-about p {
      max-width: 720px;
      margin: 0 auto;
      text-align: center;
      line-height: 1.7;
    }
  `,
})
export class HomeAbout {
  readonly text = input.required<string>();
}
