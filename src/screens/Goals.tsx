import { useRef, useState } from 'react';
import { toKey } from '../domain/dates';
import { computeTarget, currentTarget, deficitBlocked, latestWeight } from '../domain/nutrition';
import { parseState } from '../domain/state';
import type { Activity, Goal, Profile, Sex } from '../domain/types';
import { AdjustCard } from './Adjust';
import { SharesCard } from './Shares';
import { ProteinCard } from './Protein';
import { giveFile } from '../files';
import { navigate } from '../router';
import { getState, update, useAppState } from '../store';
import { setTheme, useTheme } from '../theme';
import { Choices, Field, IconButton, int, dec, litres, parseNum, useNow } from '../ui';

const str = (n: number | null | undefined) => (n == null ? '' : String(n).replace('.', ','));

function ProfileForm({ submit, onDone }: { submit: string; onDone?: () => void }) {
  const state = useAppState();
  const year = useNow().getFullYear();
  const p = state.profile;
  const [sex, setSex] = useState<Sex>(p?.sex ?? 'unspecified');
  const [activity, setActivity] = useState<Activity>(p?.activity ?? 'light');
  const [goal, setGoal] = useState<Goal>(p?.goal ?? 'maintain');
  const [f, setF] = useState({ birthYear: str(p?.birthYear), height: str(p?.height), weight: str(latestWeight(state.weights)), targetWeight: str(p?.targetWeight) });
  const [tried, setTried] = useState(false);
  const set = (k: keyof typeof f) => (v: string) => setF({ ...f, [k]: v });
  const birthYear = parseNum(f.birthYear, year - 110, year - 10);
  const height = parseNum(f.height, 100, 250);
  const weight = parseNum(f.weight, 25, 350);
  const targetWeight = goal === 'maintain' && !f.targetWeight.trim() ? weight : parseNum(f.targetWeight, 25, 350);
  const profile: Profile | null = birthYear && height && targetWeight ? { sex, activity, goal, birthYear: Math.round(birthYear), height, targetWeight } : null;
  // Le besoin mesuré ne vaut plus si l'activité quotidienne change.
  const need = p && p.activity === activity ? state.need : null;
  const blocked = profile && weight ? deficitBlocked(profile, weight, year) : null;

  const save = () => {
    setTried(true);
    if (!profile || !weight) return;
    const key = toKey(new Date());
    update((s) => ({ ...s, profile, need, weights: latestWeight(s.weights) === weight ? s.weights : { ...s.weights, [key]: weight } }));
    // Demande au navigateur de ne pas effacer les données quand l'espace manque.
    void navigator.storage?.persist?.();
    onDone?.();
  };

  return (
    <>
      <section className="card form">
        <h2>Votre but</h2>
        <Choices label="But" value={goal} onChange={setGoal} options={[{ value: 'lose', name: 'Perdre' }, { value: 'maintain', name: 'Maintenir' }, { value: 'gain', name: 'Prendre' }]} />
        <Field label="Poids actuel" unit="kg" value={f.weight} onChange={set('weight')} error={tried && !weight && 'Entre 25 et 350 kg'} />
        <Field label="Poids visé" unit="kg" value={f.targetWeight} onChange={set('targetWeight')} error={tried && !targetWeight && 'Entre 25 et 350 kg'} />
      </section>
      <section className="card form">
        <h2>Pour le calcul</h2>
        <Field label="Taille" unit="cm" value={f.height} onChange={set('height')} error={tried && !height && 'Entre 100 et 250 cm'} />
        <Field label="Année de naissance" value={f.birthYear} onChange={set('birthYear')} error={tried && !birthYear && 'Par exemple 1990'} />
        <span className="field-label">Sexe (la formule en tient compte)</span>
        <Choices label="Sexe" value={sex} onChange={setSex} options={[{ value: 'female', name: 'Femme' }, { value: 'male', name: 'Homme' }, { value: 'unspecified', name: 'Non précisé' }]} />
        <span className="field-label">Activité habituelle</span>
        <Choices label="Activité" value={activity} onChange={setActivity} options={[{ value: 'low', name: 'Faible' }, { value: 'light', name: 'Légère' }, { value: 'moderate', name: 'Modérée' }, { value: 'high', name: 'Forte' }]} />
        <p className="muted">Votre quotidien, sans les séances que vous noterez dans le journal.</p>
      </section>
      {profile && weight && <p className="note">Objectif calculé : <b>{int(computeTarget(profile, weight, year, need).kcal)} kcal par jour</b>. C’est une estimation, pas un avis médical.</p>}
      {blocked && <p className="note">{blocked === 'age' ? 'Avant 18 ans, l’application ne calcule pas de déficit calorique.' : 'Votre poids est déjà bas pour votre taille : l’application ne calcule pas de déficit calorique.'} Parlez-en à un médecin.</p>}
      {tried && (!profile || !weight) && <p role="alert" className="error">Vérifiez les champs signalés.</p>}
      <button type="button" className="btn primary" onClick={save}>{submit}</button>
    </>
  );
}

function Restore() {
  const input = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  const load = async (file: File | undefined) => {
    if (!file) return;
    let parsed = null;
    try {
      parsed = parseState(JSON.parse(await file.text()));
    } catch {
      /* message ci-dessous */
    }
    if (!parsed) return setMessage('Ce fichier n’est pas une sauvegarde de l’application.');
    const n = Object.keys(parsed.days).length;
    if (getState().profile && !confirm(`Remplacer toutes vos données par cette sauvegarde (${n} ${n > 1 ? 'jours' : 'jour'}) ?`)) return;
    update(() => parsed);
    setMessage('Sauvegarde restaurée.');
  };
  return (
    <>
      <button type="button" className="btn soft" onClick={() => input.current?.click()}>Restaurer</button>
      <input ref={input} hidden type="file" accept=".json,application/json" aria-label="Fichier de sauvegarde" onChange={(e) => { void load(e.target.files?.[0]); e.target.value = ''; }} />
      {message && <p role="status" className="status">{message}</p>}
    </>
  );
}

async function backup() {
  const name = `alimentation-${toKey(new Date())}.json`;
  const file = new File([JSON.stringify(getState())], name, { type: 'application/json' });
  await giveFile(file);
}

function CustomTarget({ onDone }: { onDone: () => void }) {
  const t = currentTarget(getState(), new Date().getFullYear());
  const [f, setF] = useState({ kcal: str(t.kcal), carbs: str(t.carbs), protein: str(t.protein), fat: str(t.fat) });
  const set = (k: keyof typeof f) => (v: string) => setF({ ...f, [k]: v });
  const kcal = parseNum(f.kcal, 800, 8000);
  const carbs = parseNum(f.carbs, 0, 1500);
  const protein = parseNum(f.protein, 0, 1000);
  const fat = parseNum(f.fat, 0, 1000);
  const ok = kcal !== null && carbs !== null && protein !== null && fat !== null;
  const sum = 4 * (carbs ?? 0) + 4 * (protein ?? 0) + 9 * (fat ?? 0);
  return (
    <section className="card form">
      <h2>Objectif personnalisé</h2>
      <Field label="Calories" unit="kcal" value={f.kcal} onChange={set('kcal')} error={kcal === null && 'Entre 800 et 8 000 kcal'} />
      <Field label="Glucides" unit="g" value={f.carbs} onChange={set('carbs')} error={carbs === null && 'Nombre attendu'} />
      <Field label="Protéines" unit="g" value={f.protein} onChange={set('protein')} error={protein === null && 'Nombre attendu'} />
      <Field label="Lipides" unit="g" value={f.fat} onChange={set('fat')} error={fat === null && 'Nombre attendu'} />
      {ok && Math.abs(sum - kcal) > kcal * 0.05 && <p className="note">Ces macros représentent {int(sum)} kcal, pas {int(kcal)}.</p>}
      <button type="button" className="btn primary" disabled={!ok} onClick={() => { if (ok) { update((s) => ({ ...s, customTarget: { kcal, carbs, protein, fat } })); onDone(); } }}>Enregistrer</button>
      <button type="button" className="btn soft" onClick={() => { update((s) => ({ ...s, customTarget: null })); onDone(); }}>Utiliser l’objectif calculé</button>
    </section>
  );
}

export function GoalsScreen() {
  const state = useAppState();
  const [mode, setMode] = useState<'view' | 'profile' | 'target'>('view');
  const theme = useTheme();
  const t = currentTarget(state, useNow().getFullYear());
  const p = state.profile!;
  const energy = 4 * t.carbs + 4 * t.protein + 9 * t.fat || 1;
  const parts = [['Glucides', t.carbs, 4, '#ddf25b'], ['Protéines', t.protein, 4, '#f79abb'], ['Lipides', t.fat, 9, '#8fc7f5']] as const;
  const water = (n: number) => update((s) => ({ ...s, waterGoal: Math.min(4000, Math.max(500, s.waterGoal + n)) }));
  const installed = matchMedia('(display-mode: standalone)').matches;
  const show = (m: typeof mode) => { setMode(m); window.scrollTo(0, 0); };

  if (mode === 'profile') return <main className="screen"><h1>Mon profil</h1><ProfileForm submit="Enregistrer" onDone={() => show('view')} /><button type="button" className="btn soft" onClick={() => show('view')}>Annuler</button></main>;
  if (mode === 'target') return <main className="screen"><h1>Mes objectifs</h1><CustomTarget onDone={() => show('view')} /><button type="button" className="btn soft" onClick={() => show('view')}>Annuler</button></main>;

  return (
    <main className="screen">
      <h1>Mes objectifs</h1>
      <section className="card dark">
        <span className="light">{state.customTarget ? 'Objectif personnalisé' : state.need !== null ? 'Objectif ajusté à vos résultats' : 'Objectif calculé pour vous'}</span>
        <strong className="big">{int(t.kcal)} kcal</strong>
        <div className="split">{parts.map(([n, g, k, c]) => <span key={n} style={{ width: `${(g * k * 100) / energy}%`, background: c }} />)}</div>
        <div className="macros">{parts.map(([n, g, , c]) => <div key={n}><span><i style={{ background: c }} />{n}</span><b>{int(g)} g</b></div>)}</div>
      </section>
      <button type="button" className="btn outline" onClick={() => show('target')}>Personnaliser l’objectif</button>
      <SharesCard />
      <ProteinCard />
      <AdjustCard />
      <dl className="card table">
        <div><dt>Poids actuel</dt><dd>{dec(latestWeight(state.weights) ?? p.targetWeight)} kg</dd></div>
        <div><dt>Poids visé</dt><dd>{dec(p.targetWeight)} kg</dd></div>
        <div><dt>Taille</dt><dd>{dec(p.height)} cm</dd></div>
        <div><dt>Eau par jour</dt><dd className="stepper"><IconButton icon="minus" label="Moins d’eau" onClick={() => water(-250)} />{litres(state.waterGoal)} L<IconButton icon="plus" label="Plus d’eau" onClick={() => water(250)} /></dd></div>
      </dl>
      <button type="button" className="btn outline" onClick={() => show('profile')}>Modifier mon profil</button>
      <button type="button" className="btn outline" onClick={() => navigate('/rappels')}>Régler les rappels</button>
      <button type="button" className="btn outline" onClick={() => navigate('/ecartes')}>Aliments que je n’aime pas</button>
      <section className="card form">
        <h2>Apparence</h2>
        <Choices label="Apparence" value={theme} onChange={setTheme} options={[{ value: 'auto', name: 'Automatique' }, { value: 'light', name: 'Clair' }, { value: 'dark', name: 'Sombre' }]} />
        <p className="muted">Automatique suit le réglage du téléphone.</p>
      </section>
      <section className="card">
        <h2>Mes données</h2>
        <p className="muted">Tout reste sur ce téléphone. Faites une sauvegarde de temps en temps : supprimer l’application efface vos données.</p>
        <div className="two"><button type="button" className="btn lime" onClick={() => void backup()}>Sauvegarder</button><Restore /></div>
      </section>
      <p className="note">Valeurs nutritionnelles : Anses, table Ciqual 2025 ; produits scannés : Open Food Facts (licence ODbL) ; dépense des activités : Compendium 2024. Les portions et les dépenses sont des estimations.</p>
      {!installed && <section className="card"><h2>Installer l’application</h2><p className="muted">iPhone : dans Safari, bouton Partager, puis « Sur l’écran d’accueil ». Android : dans Chrome, menu ⋮, puis « Installer l’application ».</p></section>}
    </main>
  );
}

export function Onboarding() {
  return (
    <main className="screen">
      <header><h1>Bienvenue</h1><p className="muted">Quelques informations pour calculer votre objectif. Elles ne quittent pas ce téléphone.</p></header>
      <ProfileForm submit="Commencer" />
      <Restore />
    </main>
  );
}
