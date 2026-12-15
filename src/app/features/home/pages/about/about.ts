import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { SiteContentService } from '../../../../core/site-content/site-content.service';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';

@Component({
  imports: [AsyncPipe, SectionHeader],
  selector: 'app-about',
  styleUrl: './about.scss',
  templateUrl: './about.html',
})
export class About {
  protected readonly content$ = inject(SiteContentService).content$;
}
