import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentService } from '../../../../core/site-content/site-content.service';
import { FeaturedProducts } from '../../components/featured-products/featured-products';
import { HomeAbout } from '../../components/home-about/home-about';
import { HomeContact } from '../../components/home-contact/home-contact';
import { HomePartners } from '../../components/home-partners/home-partners';

@Component({
  imports: [AsyncPipe, RouterLink, FeaturedProducts, HomeAbout, HomeContact, HomePartners],
  selector: 'app-landing',
  styleUrl: './landing.scss',
  templateUrl: './landing.html',
})
export class Landing {
  protected readonly content$ = inject(SiteContentService).content$;
}
