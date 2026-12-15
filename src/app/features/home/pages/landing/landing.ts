import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../../core/products/product.service';
import { SiteContentService } from '../../../../core/site-content/site-content.service';
import { Loader } from '../../../../shared/components/loader/loader';
import { ProductCard } from '../../../../shared/components/product-card/product-card';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';
import { toLoadState } from '../../../../shared/rxjs/load-state';

@Component({
  imports: [AsyncPipe, RouterLink, Loader, ProductCard, SectionHeader],
  selector: 'app-landing',
  styleUrl: './landing.scss',
  templateUrl: './landing.html',
})
export class Landing {
  protected readonly content$ = inject(SiteContentService).content$;
  protected readonly featured$ = inject(ProductService).getFeatured().pipe(toLoadState());
}
