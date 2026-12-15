import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { BehaviorSubject, Observable, switchMap } from 'rxjs';
import { ApiError } from '../../../../core/api/api-error';
import { StoredContactMessage } from '../../../../core/contact/contact.model';
import { ContactService } from '../../../../core/contact/contact.service';
import { Loader } from '../../../../shared/components/loader/loader';
import { toLoadState } from '../../../../shared/rxjs/load-state';

@Component({
  imports: [AsyncPipe, DatePipe, Loader],
  selector: 'app-messages',
  styleUrl: './messages.scss',
  templateUrl: './messages.html',
})
export class Messages {
  private readonly contactService = inject(ContactService);
  private readonly refresh$ = new BehaviorSubject<void>(undefined);

  protected readonly error = signal<string | null>(null);
  protected readonly messages$ = this.refresh$.pipe(
    switchMap(() => this.contactService.getAll().pipe(toLoadState())),
  );

  protected markAsRead(message: StoredContactMessage): void {
    this.run(this.contactService.markAsRead(message.id));
  }

  protected remove(message: StoredContactMessage): void {
    if (!confirm(`Excluir a mensagem de ${message.name}?`)) return;
    this.run(this.contactService.delete(message.id));
  }

  private run(request$: Observable<unknown>): void {
    this.error.set(null);
    request$.subscribe({
      next: () => this.refresh$.next(),
      error: (error: ApiError) => this.error.set(error.message),
    });
  }
}
