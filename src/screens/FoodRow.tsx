import type { ReactNode } from 'react';
import { usualGrams } from '../domain/foods';
import type { Food, MealId } from '../domain/types';
import { navigate } from '../router';
import { addFood, updateMeal, useAppState } from '../store';
import { dec, IconButton, int } from '../ui';

/** Un aliment à ajouter. Déjà noté : la ligne montre sa vraie quantité, et la toucher la modifie. */
export function FoodRow({ date, meal, food: f, protein, children }: { date: string; meal: MealId; food: Food; protein?: boolean; children?: ReactNode }) {
  const state = useAppState();
  const added = (state.days[date]?.meals[meal] ?? []).filter((e) => e.foodId === f.id);
  const usual = usualGrams(state, f, meal);
  const grams = added.length ? added.reduce((n, e) => n + e.grams, 0) : usual;
  const label = added.length
    ? `Noté : ${dec(grams)} g${added.length > 1 ? ` en ${added.length} fois` : ''}`
    : usual !== f.portion ? `Comme la dernière fois : ${dec(usual)} g` : `${f.portionLabel} (${dec(f.portion)} g)`;
  const open = added.length > 1 ? `/repas/${date}/${meal}`
    : added.length ? `/entree/${date}/${meal}/${added[0].id}`
      : `/aliment/${date}/${meal}/${encodeURIComponent(f.id)}`;
  return (
    <div className="row">
      <button type="button" className="row-main" onClick={() => navigate(open)}>
        <span className="grow"><b>{f.name}</b><small>{label}, {int((f.kcal * grams) / 100)} kcal{protein && `, ${int((f.protein * grams) / 100)} g de protéines`}</small></span>
      </button>
      {children}
      {added.length
        ? <IconButton icon="check" label={`Retirer ${f.name}`} tone="lime" onClick={() => updateMeal(date, meal, (l) => l.filter((e) => e.id !== added.at(-1)!.id))} />
        : <IconButton icon="plus" label={`Ajouter ${f.name}`} onClick={() => addFood(date, meal, f, usual)} />}
    </div>
  );
}
