import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  styleUrl: './section-header.scss',
  templateUrl: './section-header.html',
})
export class SectionHeader {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
}
