import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiClient } from '../api/api-client';
import { ContactMessage, ContactReceipt } from './contact.model';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly api = inject(ApiClient);

  send(message: ContactMessage): Observable<ContactReceipt> {
    return this.api.post<ContactReceipt>('/contact-messages', message);
  }
}
