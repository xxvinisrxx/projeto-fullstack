import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiClient } from '../api/api-client';
import { ContactMessage, ContactReceipt, StoredContactMessage } from './contact.model';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly api = inject(ApiClient);

  send(message: ContactMessage): Observable<ContactReceipt> {
    return this.api.post<ContactReceipt>('/contact-messages', message);
  }

  getAll(): Observable<StoredContactMessage[]> {
    return this.api.get<StoredContactMessage[]>('/contact-messages');
  }

  markAsRead(id: string): Observable<StoredContactMessage> {
    return this.api.put<StoredContactMessage>(`/contact-messages/${id}/read`, {});
  }

  delete(id: string): Observable<void> {
    return this.api.delete<void>(`/contact-messages/${id}`);
  }
}
