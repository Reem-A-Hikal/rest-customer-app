import { Store } from '@ngrx/store';
import {
  afterNextRender,
  Component,
  inject,
  Injector,
  OnInit,
} from '@angular/core';
import {
  NavigationEnd,
  NavigationError,
  Router,
  RouterOutlet,
} from '@angular/router';
import { FooterComponent } from './shared/components/footer/footer.component';
import { BackToTopComponent } from './shared/components/back-to-top/back-to-top.component';
import { CartActions } from './store/cart/cart.actions';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, take } from 'rxjs';
import { FooterCompactComponent } from './shared/components/footer-compact/footer-compact.component';
import { CartSyncService } from './features/cart/services/cart-sync.service';
import { hideBootLoader } from './shared/utils/boot-loader';

type FooterVariant = 'full' | 'compact' | 'none';
@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    FooterComponent,
    BackToTopComponent,
    FooterCompactComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly router = inject(Router);
  private readonly cartSync = inject(CartSyncService);
  private readonly injector = inject(Injector);

  title = 'rest-customer-app';

  constructor() {
    this.router.events
      .pipe(
        filter(
          (e) => e instanceof NavigationEnd || e instanceof NavigationError,
        ),
        take(1),
      )
      .subscribe(() =>
        afterNextRender(() => hideBootLoader(), { injector: this.injector }),
      );
  }

  protected readonly footer = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((): FooterVariant => this.currentFooterVariant()),
    ),
    { initialValue: 'none' as FooterVariant },
  );

  ngOnInit(): void {
    this.store.dispatch(CartActions.loadCartFromStorage());
  }

  private currentFooterVariant(): FooterVariant {
    let route = this.router.routerState.snapshot.root;
    while (route.firstChild) route = route.firstChild;

    return route.data['footer'] ?? 'full';
  }
}
