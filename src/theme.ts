import { useSyncExternalStore } from 'react';

/** Réglage propre à cet appareil : il ne fait pas partie de la sauvegarde. */
export type Theme = 'auto' | 'light' | 'dark';

// Même clé et même règle que le script de index.html, qui évite un flash clair au démarrage.
const KEY = 'app-alimentation-theme';
const system = matchMedia('(prefers-color-scheme: dark)');
const listeners = new Set<() => void>();

function read(): Theme {
  const v = localStorage.getItem(KEY);
  return v === 'light' || v === 'dark' ? v : 'auto';
}
let theme = read();

function apply() {
  const dark = theme === 'dark' || (theme === 'auto' && system.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.style.background = '';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#17101b' : '#f4f5f0');
}

system.addEventListener('change', apply);
// Le téléphone peut changer de mode pendant que l'application est en arrière-plan.
document.addEventListener('visibilitychange', apply);
window.addEventListener('storage', (e) => {
  if (e.key !== KEY) return;
  theme = read();
  apply();
  listeners.forEach((l) => l());
});
apply();

export function setTheme(next: Theme) {
  theme = next;
  try {
    if (next === 'auto') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, next);
  } catch {
    /* le choix vaut alors jusqu'à la fermeture */
  }
  apply();
  listeners.forEach((l) => l());
}

export const useTheme = () => useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => theme);
