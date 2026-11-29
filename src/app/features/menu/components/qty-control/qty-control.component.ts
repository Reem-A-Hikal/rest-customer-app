import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FlyToCartDirective } from '../../../../shared/directives/fly-to-cart.directive';
import { TranslocoPipe } from '@jsverse/transloco';
import { MAX_QUANTITY_PER_ITEM } from '../../../../shared/constants/cart.constants';

@Component({
  selector: 'app-qty-control',
  imports: [FlyToCartDirective, TranslocoPipe],
  templateUrl: './qty-control.component.html',
  styleUrls: ['./qty-control.component.css'],
})
export class QtyControlComponent implements OnChanges {
  @Input({ required: true }) quantity = 0;
  @Input() name = '';
  @Input() max = MAX_QUANTITY_PER_ITEM;
  @Output() add = new EventEmitter<void>();
  @Output() increment = new EventEmitter<void>();
  @Output() decrement = new EventEmitter<void>();

  protected toggled = false;

  ngOnChanges(changes: SimpleChanges): void {
    const q = changes['quantity'];
    this.toggled =
      !!q &&
      !q.firstChange &&
      (q.previousValue === 0) !== (q.currentValue === 0);
  }

  protected get atMax(): boolean {
    return this.quantity >= this.max;
  }
}
