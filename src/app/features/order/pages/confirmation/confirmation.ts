import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { OrderService } from '../../../../core/orders/order.service';
import { Loader } from '../../../../shared/components/loader/loader';
import { toLoadState } from '../../../../shared/rxjs/load-state';

@Component({
  imports: [AsyncPipe, CurrencyPipe, RouterLink, Loader],
  selector: 'app-confirmation',
  styleUrl: './confirmation.scss',
  templateUrl: './confirmation.html',
})
export class Confirmation {
  private readonly orderService = inject(OrderService);

  readonly id = input.required<string>();
  protected readonly order$ = toObservable(this.id).pipe(
    switchMap((id) => this.orderService.getById(id).pipe(toLoadState())),
  );
}
