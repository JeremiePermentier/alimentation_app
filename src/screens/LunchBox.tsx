import { boxedLunch } from '../domain/cuisine';
import type { MealId } from '../domain/types';
import { update, useAppState } from '../store';

/** Midi des jours de semaine : ne proposer que ce qui s'emporte. */
export function LunchBox({ date, meal }: { date: string; meal: MealId }) {
  const state = useAppState();
  if (!boxedLunch({ ...state, lunchbox: true }, date, meal)) return null;
  return (
    <section className="card shop">
      <label className="check setting"><input type="checkbox" checked={state.lunchbox !== false} onChange={(e) => { const lunchbox = e.target.checked; update((s) => ({ ...s, lunchbox })); }} /><span className="grow">Midi en gamelle<small className="block muted">Du lundi au vendredi, seulement des plats qui s’emportent</small></span></label>
    </section>
  );
}
