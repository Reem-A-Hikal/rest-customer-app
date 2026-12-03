import { Component, Input } from '@angular/core';
import { BaseDishCardComponent } from '../../../menu/components/base-dish-card/base-dish-card.component';
import { ServingStyle } from '../../../menu/models/menu.model';
import { QtyControlComponent } from '../../../menu/components/qty-control/qty-control.component';
import { DishImageComponent } from '../../../menu/components/dish-image/dish-image.component';
import {
  LocalizedDescriptionPipe,
  LocalizedNamePipe,
} from '../../../../core/i18n/localized';
import { TranslocoPipe } from '@jsverse/transloco';
import { DecimalPipe } from '@angular/common';

type ServingKey = 'hot' | 'cold' | 'sweet';

@Component({
  selector: 'app-dish-plate',
  imports: [
    DecimalPipe,
    TranslocoPipe,
    LocalizedNamePipe,
    LocalizedDescriptionPipe,
    DishImageComponent,
    QtyControlComponent,
  ],
  templateUrl: './dish-plate.component.html',
  styleUrls: ['./dish-plate.component.css'],
})
export class DishPlateComponent extends BaseDishCardComponent {
  @Input() index = 0;
  protected get order(): string {
    return String(this.index + 1).padStart(2, '0');
  }

  protected get reverse(): boolean {
    return this.index % 2 === 1;
  }

  protected get serving(): ServingKey | null {
    switch (this.product.servingStyle) {
      case ServingStyle.Hot:
        return 'hot';
      case ServingStyle.Cold:
        return 'cold';
      case ServingStyle.Sweet:
        return 'sweet';
      default:
        return null;
    }
  }
}
