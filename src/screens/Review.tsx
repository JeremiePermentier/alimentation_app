import { useEffect } from 'react';
import { addDays, shortDate, toKey } from '../domain/dates';
import { EXTRA_INFO } from '../domain/extras';
import { EXTRAS, proteinAllowed } from '../domain/nutrition';
import { mondayOf, reviewToAnnounce, weekAdvice, weekReview } from '../domain/review';
import { navigate, replace } from '../router';
import { update, useAppState } from '../store';
import { dec, Icon, IconButton, int, PageHeader, useNow } from '../ui';

const signed = (n: number, text: string) => `${n > 0 ? '+' : '−'}${text}`;
/** Espaces insécables : pas de ponctuation seule en début de ligne. */
const tidy = (text: string) => text.replace(/ ([:;?!»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? 's' : ''}`;

export function ReviewNotice() {
  const state = useAppState();
  const week = reviewToAnnounce(state, toKey(useNow()));
  if (!week) return null;
  return (
    <button type="button" className="card lime notice" onClick={() => navigate(`/bilan/${week}`)}>
      <span className="grow"><b>Votre bilan de la semaine</b><small>Moyennes, poids et un conseil</small></span><Icon name="next" />
    </button>
  );
}

export function ReviewScreen({ week }: { week?: string }) {
  const state = useAppState();
  const today = toKey(useNow());
  const current = mondayOf(today);
  const last = addDays(current, -7);
  // Sans choix : la dernière semaine finie, ou celle en cours si rien n'y est noté.
  const monday = week ? mondayOf(week) : weekReview(state, last, today).tracked ? last : current;
  const r = weekReview(state, monday, today);
  const before = weekReview(state, addDays(monday, -7), today);
  const adult = proteinAllowed(state, Number(monday.slice(0, 4)));
  const advice = weekAdvice(state, monday, today);
  const go = (key: string) => replace(`/bilan/${key}`, history.state ?? {});

  useEffect(() => {
    if (monday === last) update((s) => (s.reviewSeen === last ? s : { ...s, reviewSeen: last }));
  }, [monday, last]);

  const empty = !r.tracked && !r.weighings && !r.activeDays;
  return (
    <main className="screen">
      <PageHeader title="Bilan de la semaine" parent="/progres" />
      <div className="day-header">
        <IconButton icon="back" label="Semaine précédente" tone="white" onClick={() => go(addDays(monday, -7))} />
        <div className="day-title review-title"><b>{monday === current ? 'Cette semaine' : monday === last ? 'Semaine dernière' : 'Semaine'}</b><span className="muted">{shortDate(monday)} au {shortDate(addDays(monday, 6))}</span></div>
        <IconButton icon="next" label="Semaine suivante" tone="white" disabled={monday >= current} onClick={() => go(addDays(monday, 7))} />
      </div>
      {empty ? <section className="card"><p className="muted">Rien de noté cette semaine.</p></section> : (
        <>
          <section className="card lime"><h2>{tidy(advice.title)}</h2><p>{tidy(advice.text)}</p>{advice.action && <button type="button" className="link" onClick={() => navigate(advice.action!.to)}>{advice.action.name}</button>}</section>
          <section className="card review">
            <h2>Alimentation</h2>
            <dl className="table">
              <div><dt>Jours notés</dt><dd>{r.tracked} sur {r.elapsed}</dd></div>
              {r.eaten && r.budget && (
                <>
                  <div><dt>Calories par jour</dt><dd>{int(r.eaten.kcal)} kcal<small>objectif {int(r.budget.kcal)}</small></dd></div>
                  <div><dt>Protéines par jour</dt><dd>{int(r.eaten.protein)} g<small>objectif {int(r.budget.protein)}</small></dd></div>
                  {EXTRAS.map((k) => <div key={k}><dt>{EXTRA_INFO[k].name} par jour</dt><dd>{r.extras[k] === null ? 'trop de valeurs inconnues' : <>{dec(r.extras[k])} g{adult && <small>{EXTRA_INFO[k].least ? 'viser' : 'maximum'} {EXTRA_INFO[k].limit}</small>}</>}</dd></div>)}
                  {before.eaten && <div><dt>Semaine d’avant</dt><dd>{int(before.eaten.kcal)} kcal<small>{int(before.eaten.protein)} g de protéines</small></dd></div>}
                </>
              )}
            </dl>
            {r.partial > 0 && <p className="muted">{r.partial > 1 ? `${r.partial} jours notés à moitié ne comptent pas dans les moyennes.` : 'Un jour noté à moitié ne compte pas dans les moyennes.'}</p>}
          </section>
          <section className="card review">
            <h2>Poids</h2>
            {r.weight === null ? <p className="muted">Aucune pesée cette semaine.</p> : (
              <dl className="table">
                <div><dt>Moyenne</dt><dd>{dec(r.weight)} kg<small>{plural(r.weighings, 'pesée')}</small></dd></div>
                <div><dt>Par rapport à la semaine d’avant</dt><dd>{r.change === null ? 'pas assez de pesées' : Math.abs(r.change) < 0.05 ? 'stable' : `${signed(r.change, dec(Math.abs(r.change)))} kg`}</dd></div>
              </dl>
            )}
          </section>
          <section className="card review">
            <h2>Activités et compléments</h2>
            <dl className="table">
              <div><dt>Activités</dt><dd>{r.activeDays ? <>{plural(r.activeDays, 'jour')}<small>{int(r.minutes)} min, {int(r.burned)} kcal</small></> : 'rien de noté'}</dd></div>
              {r.supplements.map((s) => <div key={s.id}><dt>{s.name}</dt><dd>{s.taken} {s.taken > 1 ? 'jours' : 'jour'} sur {s.days}</dd></div>)}
            </dl>
          </section>
          {monday === current && <p className="note">La journée d’aujourd’hui n’entre pas encore dans les moyennes.</p>}
        </>
      )}
    </main>
  );
}
