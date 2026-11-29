import { animate, style, transition, trigger } from '@angular/animations';

const LEAVE_MS = 200;
const ENTER_MS = 250;
const EASE_OUT_SOFT = 'cubic-bezier(0.22, 1, 0.36, 1)';

export const collapseLeave = trigger('collapseLeave', [
  transition(':leave', [
    style({ height: '*', opacity: 1, overflow: 'hidden' }),
    animate(
      `${LEAVE_MS}ms ${EASE_OUT_SOFT}`,
      style({ height: 0, opacity: 0, paddingBottom: 0, marginTop: 0 }),
    ),
  ]),
]);

export const collapseEnter = trigger('collapseEnter', [
  transition('void => new', [
    style({ height: 0, opacity: 0, paddingBottom: 0, overflow: 'hidden' }),
    animate(
      `${ENTER_MS}ms ${EASE_OUT_SOFT}`,
      style({ height: '*', opacity: 1, paddingBottom: '*' }),
    ),
  ]),
]);

export const prefersReducedMotion = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
