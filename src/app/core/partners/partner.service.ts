import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, shareReplay, switchMap, tap } from 'rxjs';
import { ApiClient } from '../api/api-client';
import { Partner, PartnerInput } from './partner.model';

@Injectable({ providedIn: 'root' })
export class PartnerService {
  private readonly api = inject(ApiClient);
  private readonly refresh$ = new BehaviorSubject<void>(undefined);

  /** Shared by the public map and the admin tab; refetched after every change. */
  readonly partners$: Observable<Partner[]> = this.refresh$.pipe(
    switchMap(() => this.api.get<Partner[]>('/partners')),
    shareReplay({ bufferSize: 1, refCount: false }),
  );

  create(input: PartnerInput): Observable<Partner> {
    return this.api.post<Partner>('/partners', input).pipe(tap(() => this.refresh$.next()));
  }

  update(id: string, input: PartnerInput): Observable<Partner> {
    return this.api.put<Partner>(`/partners/${id}`, input).pipe(tap(() => this.refresh$.next()));
  }

  delete(id: string): Observable<void> {
    return this.api.delete<void>(`/partners/${id}`).pipe(tap(() => this.refresh$.next()));
  }
}
