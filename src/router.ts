import { useSyncExternalStore } from 'react';

/** Petit routeur par ancre : le bouton retour du téléphone fonctionne, sans serveur à configurer. */
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
window.addEventListener('popstate', emit);
window.addEventListener('hashchange', emit);

const path = () => location.hash.slice(1) || '/';
const depth = (): number => history.state?.depth ?? 0;

export const usePath = () =>
  useSyncExternalStore((l) => {
    listeners.add(l);
    return () => listeners.delete(l);
  }, path);

export function navigate(to: string) {
  if (to === path()) return;
  history.pushState({ depth: depth() + 1 }, '', `#${to}`);
  window.scrollTo(0, 0);
  emit();
}

/** Remplace la page courante, sans laisser de trace dans l'historique. */
export function replace(to: string, state: object = {}) {
  history.replaceState({ ...state, depth: depth() }, '', `#${to}`);
  window.scrollTo(0, 0);
  emit();
}

/** Saute par-dessus la page précédente : fiche recette, liste, puis le repas d'où l'on venait. */
export function backTwice(parent: string) {
  if (depth() > 1) history.go(-2);
  else replace(parent);
}

/** Revient à la page précédente, ou à `parent` si l'application s'est ouverte ici. */
export function back(parent: string) {
  if (depth() > 0) history.back();
  else replace(parent);
}
