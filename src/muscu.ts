import { toKey } from './domain/dates';
import { importMuscu, MUSCU_KEY } from './domain/muscu';
import { getState, update } from './store';

export function readMuscu(): unknown {
  try {
    return JSON.parse(localStorage.getItem(MUSCU_KEY) ?? 'null');
  } catch {
    return null;
  }
}

/** Ajoute au journal les nouvelles séances de l'application Muscu. */
export function syncMuscu() {
  const state = getState();
  if (!state.profile) return;
  const next = importMuscu(state, readMuscu(), toKey(new Date()));
  if (next !== state) update(() => next);
}

// La séance s'enregistre dans un cadre ou un autre onglet : le navigateur nous prévient.
window.addEventListener('storage', (e) => { if (e.key === MUSCU_KEY) syncMuscu(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) syncMuscu(); });
