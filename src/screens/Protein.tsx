import { currentTarget, latestWeight, PROTEIN_CHOICES, proteinAllowed, proteinCapped } from '../domain/nutrition';
import { update, useAppState } from '../store';
import { Choices, dec, int, useNow } from '../ui';

export function ProteinCard() {
  const state = useAppState();
  const year = useNow().getFullYear();
  if (!proteinAllowed(state, year)) return null;
  const value = state.proteinPerKg;
  const { protein } = currentTarget(state, year);
  const weight = latestWeight(state.weights) ?? state.profile!.targetWeight;
  return (
    <section className="card form">
      <h2>Protéines et musculation</h2>
      {state.customTarget ? (
        <>
          <p className="muted">Votre objectif est personnalisé : vos protéines restent celles que vous avez saisies.</p>
          <button type="button" className="btn soft" onClick={() => update((s) => ({ ...s, customTarget: null }))}>Utiliser l’objectif calculé</button>
        </>
      ) : (
        <>
          <Choices label="Protéines par kilo de poids" value={value ?? 0} onChange={(v) => update((s) => ({ ...s, proteinPerKg: v || null }))}
            options={[{ value: 0, name: 'Standard', sub: '25 % kcal' }, ...PROTEIN_CHOICES.map((n) => ({ value: n as number, name: `${dec(n)} g`, sub: 'par kilo' }))]} />
          {value === null
            ? <p className="muted">Aujourd’hui, <b>{int(protein)} g par jour</b>, soit {dec(protein / weight)} g par kilo. En musculation, 1,6 g par kilo et par jour suffit le plus souvent pour progresser. 2 g est le haut de la fourchette conseillée.</p>
            : <p className="muted">Soit <b>{int(protein)} g par jour</b>, séance ou non. Vos calories ne changent pas : les glucides s’ajustent. Le journal vous indique combien viser à chaque repas.</p>}
          {proteinCapped(state, year) && <p className="muted">Quantité limitée à 35 % de vos calories, pour laisser de la place au reste.</p>}
          <p className="muted">En cas de maladie des reins ou de grossesse, demandez d’abord à votre médecin.</p>
        </>
      )}
    </section>
  );
}
