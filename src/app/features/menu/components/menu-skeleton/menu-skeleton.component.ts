import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-skeleton',
  host: { class: 'block', 'aria-hidden': 'true' },
  templateUrl: './menu-skeleton.component.html',
  styleUrls: ['./menu-skeleton.component.css'],
})
export class MenuSkeletonComponent {
  readonly rows = [1, 2, 3, 4, 5, 6];
}
