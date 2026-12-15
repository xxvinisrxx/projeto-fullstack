import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, shareReplay, switchMap, tap } from 'rxjs';
import { ApiClient } from '../api/api-client';
import { SiteContent } from './site-content.model';

@Injectable({ providedIn: 'root' })
export class SiteContentService {
  private readonly api = inject(ApiClient);
  private readonly refresh$ = new BehaviorSubject<void>(undefined);

  /** Shared by every public page; emits again after the admin saves new content. */
  readonly content$: Observable<SiteContent> = this.refresh$.pipe(
    switchMap(() => this.api.get<SiteContent>('/site-content')),
    shareReplay({ bufferSize: 1, refCount: false }),
  );

  update(content: SiteContent): Observable<SiteContent> {
    return this.api
      .put<SiteContent>('/site-content', content)
      .pipe(tap(() => this.refresh$.next()));
  }
}
