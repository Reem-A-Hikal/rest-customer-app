export function hideBootLoader(): void {
  const el = document.getElementById('boot');
  if (!el) return;

  el.classList.add('boot--hide');
  el.addEventListener('transitionend', () => el.remove(), { once: true });
  setTimeout(() => el.remove(), 500);
}
