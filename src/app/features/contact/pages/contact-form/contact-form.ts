import { AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { ApiError } from '../../../../core/api/api-error';
import { ContactService } from '../../../../core/contact/contact.service';
import { SiteContentService } from '../../../../core/site-content/site-content.service';
import { FieldError } from '../../../../shared/components/field-error/field-error';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';

@Component({
  imports: [AsyncPipe, ReactiveFormsModule, FieldError, SectionHeader],
  selector: 'app-contact-form',
  styleUrl: './contact-form.scss',
  templateUrl: './contact-form.html',
})
export class ContactForm {
  private readonly contactService = inject(ContactService);

  protected readonly content$ = inject(SiteContentService).content$;
  protected readonly sending = signal(false);
  protected readonly sent = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', Validators.required],
  });

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sending.set(true);
    this.error.set(null);
    this.contactService
      .send(this.form.getRawValue())
      .pipe(finalize(() => this.sending.set(false)))
      .subscribe({
        next: () => {
          this.sent.set(true);
          this.form.reset();
        },
        error: (error: ApiError) => this.error.set(error.message),
      });
  }
}
