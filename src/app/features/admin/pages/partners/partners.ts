import { AsyncPipe, DecimalPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { ApiError } from '../../../../core/api/api-error';
import { GeoPoint, Partner } from '../../../../core/partners/partner.model';
import { PartnerService } from '../../../../core/partners/partner.service';
import { FieldError } from '../../../../shared/components/field-error/field-error';
import { Loader } from '../../../../shared/components/loader/loader';
import { PartnerMap } from '../../../../shared/components/partner-map/partner-map';
import { toLoadState } from '../../../../shared/rxjs/load-state';

@Component({
  imports: [AsyncPipe, DecimalPipe, ReactiveFormsModule, FieldError, Loader, PartnerMap],
  selector: 'app-admin-partners',
  styleUrl: './partners.scss',
  templateUrl: './partners.html',
})
export class Partners {
  private readonly partnerService = inject(PartnerService);

  protected readonly partners$ = this.partnerService.partners$.pipe(toLoadState());
  protected readonly formOpen = signal(false);
  protected readonly editing = signal<Partner | null>(null);
  protected readonly location = signal<GeoPoint | null>(null);
  protected readonly locationError = signal(false);
  protected readonly saving = signal(false);
  protected readonly feedback = signal<{ type: 'success' | 'error'; text: string } | null>(null);
  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    category: ['', Validators.required],
    address: ['', Validators.required],
    city: ['', Validators.required],
    instagram: [''],
  });

  protected openCreate(): void {
    this.editing.set(null);
    this.form.reset();
    this.location.set(null);
    this.locationError.set(false);
    this.formOpen.set(true);
  }

  protected openEdit(partner: Partner): void {
    this.editing.set(partner);
    this.form.reset({ ...partner, instagram: partner.instagram ?? '' });
    this.location.set({ lat: partner.lat, lng: partner.lng });
    this.locationError.set(false);
    this.formOpen.set(true);
  }

  protected closeForm(): void {
    this.formOpen.set(false);
    this.location.set(null);
  }

  protected pick(point: GeoPoint): void {
    this.location.set(point);
    this.locationError.set(false);
  }

  protected save(): void {
    const location = this.location();
    this.locationError.set(!location);
    if (this.form.invalid || !location) {
      this.form.markAllAsTouched();
      return;
    }
    const editing = this.editing();
    const input = { ...this.form.getRawValue(), ...location };
    const request$ = editing
      ? this.partnerService.update(editing.id, input)
      : this.partnerService.create(input);

    this.saving.set(true);
    request$.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: (partner) => {
        this.feedback.set({ type: 'success', text: `"${partner.name}" salvo com sucesso.` });
        this.closeForm();
      },
      error: (error: ApiError) => this.feedback.set({ type: 'error', text: error.message }),
    });
  }

  protected remove(partner: Partner): void {
    if (!confirm(`Excluir "${partner.name}"?`)) return;
    this.partnerService.delete(partner.id).subscribe({
      next: () => this.feedback.set({ type: 'success', text: `"${partner.name}" excluído.` }),
      error: (error: ApiError) => this.feedback.set({ type: 'error', text: error.message }),
    });
  }
}
