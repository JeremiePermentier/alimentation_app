import { toKey } from '../domain/dates';
import { adjustment, MIN_DAYS, MIN_WEIGHINGS, shouldNotify } from '../domain/adjust';
import { isCreatine } from '../domain/supplements';
import { navigate } from '../router';
import { update, useAppState } from '../store';
import { dec, Icon, int, useNow } from '../ui';

function useAdjustment() {
  const state = useAppState();
  const now = useNow();
  return { state, today: toKey(now), result: adjustment(state, toKey(now), now.getFullYear()) };
}

export function AdjustCard() {
  const { state, today, result: r } = useAdjustment();
  const accept = (need: number) => {
    update((s) => ({ ...s, need: Math.round(need), needLater: null, customTarget: null }));
    window.scrollTo(0, 0);
  };
  const trend = r.status === 'ready' ? r.measure.trend : 0;
  return (
    <section className="card adjust" id="besoin">
      <h2>Votre besoin réel</h2>
      {r.status === 'waiting' && (
        <>
          <p className="muted">Avec vos repas et vos pesées, l’application peut mesurer votre vrai besoin et corriger l’objectif. Comptez environ trois semaines, en notant presque tous vos repas et en vous pesant le plus souvent possible, le matin.</p>
          <dl className="table">
            <div><dt>Jours de repas notés</dt><dd>{r.days} sur {MIN_DAYS} au moins</dd></div>
            <div><dt>Pesées</dt><dd>{r.weighings} sur {MIN_WEIGHINGS} au moins</dd></div>
          </dl>
          {r.days >= MIN_DAYS && r.weighings >= MIN_WEIGHINGS && <p className="muted">Il reste des jours sans repas notés, ou des pesées trop rapprochées. Continuez encore un peu.</p>}
        </>
      )}
      {r.status === 'noisy' && <p className="muted">Vos pesées varient encore trop pour mesurer votre besoin. Continuez à vous peser, le matin, dans les mêmes conditions.</p>}
      {r.status === 'odd' && <p className="muted">Vos repas notés et l’évolution de votre poids ne concordent pas. Il manque sans doute des repas ou des quantités : l’objectif reste donc inchangé. Si tout est bien noté, parlez-en à un médecin.</p>}
      {r.status === 'ready' && (
        <>
          <dl className="table">
            <div><dt>Période</dt><dd>{r.measure.days} jours</dd></div>
            <div><dt>Mangé par jour</dt><dd>{int(r.measure.eaten)} kcal</dd></div>
            {r.measure.exercise >= 1 && <div><dt>Dépensé en séances</dt><dd>{int(r.measure.exercise)} kcal</dd></div>}
            <div><dt>Poids</dt><dd>{Math.abs(trend) < 0.05 ? 'stable' : `${trend > 0 ? '+' : '−'}${dec(Math.abs(trend))} kg par semaine`}</dd></div>
            <div><dt>Besoin hors séances</dt><dd>{int(Math.round(r.measure.need / 10) * 10)} kcal, à {int(Math.ceil(r.measure.margin / 10) * 10)} près</dd></div>
          </dl>
          {r.change ? (
            <>
              <p>Pour votre but, l’objectif serait de <b>{int(r.target)} kcal</b> par jour.</p>
              <button type="button" className="btn primary" onClick={() => accept(r.measure.need)}>Passer à {int(r.target)} kcal</button>
              <button type="button" className="btn soft" onClick={() => update((s) => ({ ...s, needLater: today }))} disabled={state.needLater === today}>{state.needLater === today ? 'Objectif gardé' : 'Garder mon objectif'}</button>
            </>
          ) : <p>Votre objectif actuel correspond à vos résultats.</p>}
          {r.change && state.supplements.some((s) => isCreatine(s.name)) && <p className="muted">Créatine commencée depuis moins d’un mois ? Elle fait souvent prendre un peu d’eau, ce qui fausse cette mesure. Attendez avant de changer.</p>}
        </>
      )}
      {state.need !== null && <button type="button" className="link" onClick={() => update((s) => ({ ...s, need: null }))}>Revenir au calcul d’origine</button>}
    </section>
  );
}

export function AdjustNotice() {
  const { state, today, result } = useAdjustment();
  if (!shouldNotify(state, result, today)) return null;
  return (
    <button type="button" className="card lime notice" onClick={() => { navigate('/objectifs'); setTimeout(() => document.getElementById('besoin')?.scrollIntoView(), 0); }}>
      <span className="grow"><b>Nouvel objectif proposé</b><small>D’après vos repas et votre poids</small></span><Icon name="next" />
    </button>
  );
}
