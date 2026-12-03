import { Component, computed, inject, OnInit } from '@angular/core';
import { DishPlateComponent } from '../dish-plate/dish-plate.component';
import { TranslocoPipe } from '@jsverse/transloco';
import { RouterLink } from '@angular/router';
import { MenuService } from '../../../menu/services/menu.service';
import { CartFacade } from '../../../cart/services/cart.facade';
import { DishCartIntent } from '../../../menu/models/dish-cart-intent.model';
import { MenuGroup, Product } from '../../../menu/models/menu.model';

const PICKS_COUNT = 3;

function pickVaried(groups: MenuGroup[], count: number): Product[] {
  const firstPerCategory = groups.flatMap(
    (g) => g.products.find((p) => p.isPromoted) ?? [],
  );
  const promoted = groups.flatMap((g) =>
    g.products.filter((p) => p.isPromoted),
  );

  const ranked = [
    ...new Map(
      [...firstPerCategory, ...promoted].map((p) => [p.productId, p]),
    ).values(),
  ];

  const picks: Product[] = [];
  const seenStyles = new Set<Product['servingStyle']>();

  for (const p of ranked) {
    if (picks.length === count) break;
    if (!seenStyles.has(p.servingStyle)) {
      seenStyles.add(p.servingStyle);
      picks.push(p);
    }
  }
  for (const p of ranked) {
    if (picks.length === count) break;
    if (!picks.includes(p)) picks.push(p);
  }

  return picks;
}

@Component({
  selector: 'app-tonights-picks-section',
  imports: [RouterLink, TranslocoPipe, DishPlateComponent],
  templateUrl: './tonights-picks-section.component.html',
})
export class TonightsPicksSectionComponent implements OnInit {
  private readonly menu = inject(MenuService);
  private readonly cart = inject(CartFacade);

  protected readonly loading = this.menu.loading;
  protected readonly stagger = ['', 'min-[64rem]:mt-14', 'min-[64rem]:mt-28'];

  protected readonly picks = computed(() =>
    pickVaried(this.menu.menuGroups(), PICKS_COUNT).map((product) => ({
      product,
      quantity: this.cart.quantityOf(product.productId),
    })),
  );

  protected readonly layout = computed(() => {
    switch (this.picks().length) {
      case 1:
        return 'min-[64rem]:mx-auto min-[64rem]:max-w-[22rem] min-[64rem]:grid-cols-1';
      case 2:
        return 'min-[64rem]:mx-auto min-[64rem]:max-w-3xl min-[64rem]:grid-cols-2';
      default:
        return 'min-[64rem]:grid-cols-3';
    }
  });

  ngOnInit(): void {
    this.menu.loadMenu();
  }

  protected onCartIntent(intent: DishCartIntent): void {
    this.cart.handleDishIntent(intent);
  }
}
