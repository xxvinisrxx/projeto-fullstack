import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { ApiError } from '../../../../core/api/api-error';
import { Product } from '../../../../core/products/product.model';
import { ProductService } from '../../../../core/products/product.service';
import { FieldError } from '../../../../shared/components/field-error/field-error';
import { Loader } from '../../../../shared/components/loader/loader';
import { toLoadState } from '../../../../shared/rxjs/load-state';

@Component({
  imports: [AsyncPipe, CurrencyPipe, ReactiveFormsModule, FieldError, Loader],
  selector: 'app-products',
  styleUrl: './products.scss',
  templateUrl: './products.html',
})
export class Products {
  private readonly productService = inject(ProductService);

  protected readonly products$ = this.productService.getAll().pipe(toLoadState());
  protected readonly formOpen = signal(false);
  protected readonly editing = signal<Product | null>(null);
  protected readonly saving = signal(false);
  protected readonly feedback = signal<{ type: 'success' | 'error'; text: string } | null>(null);
  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    shortDescription: ['', Validators.required],
    description: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0.01)]],
    featured: [false],
  });

  protected openCreate(): void {
    this.editing.set(null);
    this.form.reset();
    this.formOpen.set(true);
  }

  protected openEdit(product: Product): void {
    this.editing.set(product);
    this.form.reset(product);
    this.formOpen.set(true);
  }

  protected closeForm(): void {
    this.formOpen.set(false);
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const editing = this.editing();
    const input = this.form.getRawValue();
    const request$ = editing
      ? this.productService.update(editing.slug, input)
      : this.productService.create(input);

    this.saving.set(true);
    request$.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: (product) => {
        this.feedback.set({ type: 'success', text: `"${product.name}" salvo com sucesso.` });
        this.formOpen.set(false);
      },
      error: (error: ApiError) => this.feedback.set({ type: 'error', text: error.message }),
    });
  }

  protected remove(product: Product): void {
    if (!confirm(`Excluir "${product.name}"?`)) return;
    this.productService.delete(product.slug).subscribe({
      next: () => this.feedback.set({ type: 'success', text: `"${product.name}" excluído.` }),
      error: (error: ApiError) => this.feedback.set({ type: 'error', text: error.message }),
    });
  }
}
