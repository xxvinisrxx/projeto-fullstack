import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SectionHeader } from '../../shared/components/section-header/section-header';

@Component({
  imports: [RouterOutlet, SectionHeader],
  selector: 'app-menu',
  styleUrl: './menu.scss',
  templateUrl: './menu.html',
})
export class Menu {}
