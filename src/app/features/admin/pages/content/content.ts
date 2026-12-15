import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize, take } from 'rxjs';
import { ApiError } from '../../../../core/api/api-error';
import { HOME_SECTIONS } from '../../../../core/site-content/site-content.model';
import { SiteContentService } from '../../../../core/site-content/site-content.service';
import { FieldError } from '../../../../shared/components/field-error/field-error';
import { phoneValidator } from '../../../../shared/validators/phone.validator';

@Component({
  imports: [ReactiveFormsModule, FieldError],
  selector: 'app-content',
  styleUrl: './content.scss',
  templateUrl: './content.html',
})
export class Content implements OnInit {
  private readonly siteContent = inject(SiteContentService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly homeSections = HOME_SECTIONS;

  protected readonly saving = signal(false);
  protected readonly feedback = signal<{ type: 'success' | 'error'; text: string } | null>(null);
  protected readonly form = this.fb.group({
    heroTitle: ['', Validators.required],
    heroSubtitle: ['', Validators.required],
    aboutText: ['', Validators.required],
    phone: ['', [Validators.required, phoneValidator]],
    email: ['', [Validators.required, Validators.email]],
    instagram: [''],
    homeSections: this.fb.group({
      menu: [true],
      about: [false],
      partners: [false],
      contact: [false],
    }),
  });

  ngOnInit(): void {
    this.siteContent.content$
      .pipe(take(1), takeUntilDestroyed(this.destroyRef))
      .subscribe((content) => this.form.reset(content));
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.siteContent
      .update(this.form.getRawValue())
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => this.feedback.set({ type: 'success', text: 'Conteúdo atualizado no site.' }),
        error: (error: ApiError) => this.feedback.set({ type: 'error', text: error.message }),
      });
  }
}
