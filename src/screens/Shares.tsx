import { useState } from 'react';
import { currentTarget } from '../domain/nutrition';
import { sharesChanged, sharesTotal, tens } from '../domain/shares';
import { DEFAULT_SHARES, MEALS, type MealId } from '../domain/types';
import { back, navigate } from '../router';
import { update, useAppState } from '../store';
import { IconButton, int, PageHeader, useNow } from '../ui';

const STEP = 5;

/** Dans les objectifs : la répartition en cours. */
export function SharesCard() {
  const state = useAppState();
  const { kcal } = currentTarget(state, useNow().getFullYear());
  return (
    <section className="card form">
      <h2>Répartition des repas</h2>
      <dl className="shares">
        {MEALS.map((m) => <div key={m.id}><dt><i style={{ background: m.color }} />{m.name}</dt><dd>{int(tens((kcal * state.mealShares[m.id]) / 100))} kcal</dd></div>)}
      </dl>
      <button type="button" className="btn soft" onClick={() => navigate('/repartition')}>Changer la répartition</button>
    </section>
  );
}

export function SharesScreen() {
  const state = useAppState();
  const { kcal } = currentTarget(state, useNow().getFullYear());
  const [shares, setShares] = useState(state.mealShares);
  const sum = sharesTotal(shares);
  const move = (id: MealId, n: number) => setShares({ ...shares, [id]: Math.min(100, Math.max(0, shares[id] + n)) });
  const save = () => { update((s) => ({ ...s, mealShares: shares })); back('/objectifs'); };
  return (
    <main className="screen with-action">
      <PageHeader title="Répartition des repas" sub={`Sur ${int(kcal)} kcal par jour`} parent="/objectifs" />
      <section className="card list" aria-label="Part de chaque repas">
        {MEALS.map((m) => (
          <div className="row" key={m.id}>
            <div className="row-main"><span className="pill" style={{ background: m.color }} /><span className="grow"><b>{m.name}</b><small>{int(tens((kcal * shares[m.id]) / 100))} kcal</small></span></div>
            <div className="stepper share-step">
              <IconButton icon="minus" label={`Moins : ${m.name}`} disabled={shares[m.id] === 0} onClick={() => move(m.id, -STEP)} />
              <b>{shares[m.id]} %</b>
              <IconButton icon="plus" label={`Plus : ${m.name}`} disabled={shares[m.id] === 100} onClick={() => move(m.id, STEP)} />
            </div>
          </div>
        ))}
      </section>
      <p role="status" className="note">
        {sum === 100 ? 'Le compte est bon : 100 %.' : sum < 100 ? <>Il reste <b>{100 - sum} %</b> à répartir, soit {int(tens((kcal * (100 - sum)) / 100))} kcal.</> : <>Il y a <b>{sum - 100} %</b> en trop : retirez-les à un repas.</>}
      </p>
      <p className="muted">Mettez 0 % à un repas que vous ne prenez pas. Dans la journée, le repère des repas suivants s’ajuste selon ce que vous avez mangé. Répartir autrement ne change pas votre total.</p>
      {sharesChanged(shares) && <button type="button" className="btn outline" onClick={() => setShares(DEFAULT_SHARES)}>Revenir à la répartition de départ</button>}
      <div className="action"><button type="button" className="btn primary" disabled={sum !== 100} onClick={save}>Enregistrer</button></div>
    </main>
  );
}
