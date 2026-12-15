import {
  afterNextRender,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import * as L from 'leaflet';
import { GeoPoint, Partner } from '../../../core/partners/partner.model';

const DEFAULT_CENTER: L.LatLngTuple = [-23.5505, -46.6333];
const MARKER_STYLE: L.CircleMarkerOptions = {
  radius: 10,
  color: '#fff',
  weight: 3,
  fillColor: '#b5651d',
  fillOpacity: 1,
};

/** Leaflet + OpenStreetMap map showing partners; optionally lets the user pick a point. */
@Component({
  selector: 'app-partner-map',
  styleUrl: './partner-map.scss',
  template: '<div #map class="partner-map" role="region" aria-label="Mapa de parceiros"></div>',
})
export class PartnerMap {
  readonly partners = input<Partner[]>([]);
  readonly selected = input<GeoPoint | null>(null);
  readonly pickable = input(false);
  readonly picked = output<GeoPoint>();

  private readonly container = viewChild.required<ElementRef<HTMLElement>>('map');
  private map?: L.Map;
  private readonly partnerLayer = L.layerGroup();
  private readonly selectionLayer = L.layerGroup();

  constructor() {
    afterNextRender(() => this.init());
    inject(DestroyRef).onDestroy(() => this.map?.remove());

    effect(() => this.renderPartners(this.partners()));
    effect(() => this.renderSelection(this.selected()));
  }

  private init(): void {
    this.map = L.map(this.container().nativeElement, { scrollWheelZoom: false }).setView(
      DEFAULT_CENTER,
      11,
    );
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.map);
    this.partnerLayer.addTo(this.map);
    this.selectionLayer.addTo(this.map);

    this.map.on('click', (event: L.LeafletMouseEvent) => {
      if (this.pickable()) {
        this.picked.emit({ lat: event.latlng.lat, lng: event.latlng.lng });
      }
    });

    this.renderPartners(this.partners());
    this.renderSelection(this.selected());
  }

  private renderPartners(partners: Partner[]): void {
    if (!this.map) return;
    this.partnerLayer.clearLayers();
    for (const partner of partners) {
      L.circleMarker([partner.lat, partner.lng], MARKER_STYLE)
        .bindPopup(this.popup(partner))
        .addTo(this.partnerLayer);
    }
    if (partners.length && !this.selected()) {
      this.map.fitBounds(L.latLngBounds(partners.map((p) => [p.lat, p.lng])), {
        padding: [40, 40],
        maxZoom: 14,
      });
    }
  }

  private renderSelection(point: GeoPoint | null): void {
    if (!this.map) return;
    this.selectionLayer.clearLayers();
    if (point) {
      L.circleMarker([point.lat, point.lng], { ...MARKER_STYLE, fillColor: '#2e86de' }).addTo(
        this.selectionLayer,
      );
      this.map.panTo([point.lat, point.lng]);
    }
  }

  // Built with textContent so partner data is never interpreted as HTML.
  private popup(partner: Partner): HTMLElement {
    const root = document.createElement('div');
    const lines: [string, string][] = [
      ['strong', partner.name],
      ['div', partner.category],
      ['div', `${partner.address} · ${partner.city}`],
    ];
    if (partner.instagram) lines.push(['div', partner.instagram]);
    for (const [tag, text] of lines) {
      const element = document.createElement(tag);
      element.textContent = text;
      root.append(element);
    }
    return root;
  }
}
