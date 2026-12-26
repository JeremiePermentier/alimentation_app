import { useEffect, useRef, useState } from 'react';
import { cleanBarcode, lookupProduct, type Draft } from '../domain/products';
import type { MealId } from '../domain/types';
import { replace } from '../router';
import { getState, update } from '../store';
import { Field, Icon, PageHeader } from '../ui';

type At = { date: string; meal: MealId };
type Status =
  | { kind: 'scanning' }
  | { kind: 'searching'; code: string }
  | { kind: 'missing'; code: string }
  | { kind: 'partial'; draft: Draft }
  | { kind: 'failed'; code: string };

function cameraMessage(error: unknown): string {
  const name = (error as Error)?.name;
  if (name === 'NotAllowedError') return 'L’accès à l’appareil photo est refusé. Autorisez-le dans les réglages du navigateur, ou tapez le code.';
  if (name === 'NotFoundError' || name === 'OverconstrainedError') return 'Aucun appareil photo trouvé. Tapez le code sous le code-barres.';
  return 'L’appareil photo ne démarre pas. Tapez le code sous le code-barres.';
}

/** Affiche la caméra et appelle `onCode` dès que deux lectures de suite concordent. */
function Camera({ onCode }: { onCode: (code: string) => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const callback = useRef(onCode);
  callback.current = onCode;
  const [error, setError] = useState('');
  const [track, setTrack] = useState<MediaStreamTrack | null>(null);
  const [light, setLight] = useState(false);

  useEffect(() => {
    let stopped = false;
    let stream: MediaStream | undefined;
    let timer = 0;
    const release = () => stream?.getTracks().forEach((t) => t.stop());

    const start = async () => {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('indisponible');
      stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } });
      if (stopped) return release();
      const el = video.current!;
      el.srcObject = stream;
      await el.play();
      const { readBarcode } = await import('../barcodeReader');
      if (stopped) return;
      const [t] = stream.getVideoTracks();
      if ((t.getCapabilities?.() as { torch?: boolean } | undefined)?.torch) setTrack(t);

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
      let last: string | null = null;
      const loop = async () => {
        if (stopped) return;
        if (el.videoWidth && !document.hidden) {
          const scale = Math.min(1, 1000 / Math.max(el.videoWidth, el.videoHeight));
          canvas.width = Math.round(el.videoWidth * scale);
          canvas.height = Math.round(el.videoHeight * scale);
          ctx.drawImage(el, 0, 0, canvas.width, canvas.height);
          const code = await readBarcode(ctx.getImageData(0, 0, canvas.width, canvas.height));
          if (stopped) return;
          if (code && code === last) {
            navigator.vibrate?.(60);
            return callback.current(code);
          }
          last = code;
        }
        timer = window.setTimeout(() => void loop().catch(fail), 120);
      };
      await loop();
    };
    const fail = (e: unknown) => {
      release();
      if (!stopped) setError(cameraMessage(e));
    };
    start().catch(fail);
    return () => {
      stopped = true;
      clearTimeout(timer);
      release();
    };
  }, []);

  const toggleLight = () => {
    track?.applyConstraints({ advanced: [{ torch: !light } as MediaTrackConstraintSet] }).then(() => setLight(!light), () => setTrack(null));
  };

  if (error) return <p role="alert" className="card">{error}</p>;
  return (
    <>
      <div className="camera"><video ref={video} muted playsInline aria-label="Image de l’appareil photo" /><div className="camera-frame" /></div>
      <p className="center">Placez le code-barres dans le cadre.</p>
      {track && <button type="button" className="btn outline" aria-pressed={light} onClick={toggleLight}>{light ? 'Éteindre la lampe' : 'Allumer la lampe'}</button>}
    </>
  );
}

/** Sans `at` : pour ranger le produit dans les réserves. */
export function ScanScreen({ at }: { at?: At }) {
  const [status, setStatus] = useState<Status>({ kind: 'scanning' });
  const [typed, setTyped] = useState('');
  const [invalid, setInvalid] = useState(false);
  const request = useRef<AbortController>(null);
  useEffect(() => () => request.current?.abort(), []);

  const openFood = (id: string) => {
    if (at) return replace(`/aliment/${at.date}/${at.meal}/${encodeURIComponent(id)}`);
    const stock = getState().pantry.find((s) => s.foodId === id);
    replace(stock ? `/reserve/${stock.id}` : `/reserve-produit/${encodeURIComponent(id)}`, { scanned: true });
  };
  const complete = (draft: Draft) => replace(at ? `/creer/${at.date}/${at.meal}` : '/creer-reserve', { draft });

  const search = async (code: string) => {
    // Déjà scanné : la fiche est sur le téléphone, avec vos corrections éventuelles.
    const known = getState().customFoods.find((f) => f.barcode === code);
    // Scanné avant les réserves : il manque le poids du paquet et l'aliment des recettes.
    if (known && (at || known.pack || known.like)) return openFood(known.id);
    setStatus({ kind: 'searching', code });
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    const timeout = setTimeout(() => controller.abort('timeout'), 12_000);
    try {
      const result = await lookupProduct(code, controller.signal);
      if (controller.signal.aborted) return;
      if (known) {
        const { pack, like } = result.kind === 'found' ? result.food : result.kind === 'partial' ? result.draft : {};
        update((s) => ({ ...s, customFoods: s.customFoods.map((f) => (f.id === known.id ? { ...f, ...(pack && { pack }), ...(like && { like }) } : f)) }));
        openFood(known.id);
      } else if (result.kind === 'found') {
        update((s) => ({ ...s, customFoods: [result.food, ...s.customFoods] }));
        openFood(result.food.id);
      } else if (result.kind === 'partial') setStatus(result);
      else setStatus({ kind: 'missing', code });
    } catch {
      if (controller.signal.aborted && controller.signal.reason !== 'timeout') return;
      if (known) openFood(known.id);
      else setStatus({ kind: 'failed', code });
    } finally {
      clearTimeout(timeout);
    }
  };
  const submit = () => {
    const code = cleanBarcode(typed);
    setInvalid(!code);
    if (code) void search(code);
  };
  const common = !at && <button type="button" className="btn outline" onClick={() => replace('/reserve')}>Choisir un aliment courant</button>;
  const again = <button type="button" className="btn soft" onClick={() => setStatus({ kind: 'scanning' })}>Scanner un autre produit</button>;

  return (
    <main className="screen">
      <PageHeader title="Scanner un produit" sub={at ? undefined : 'Pour vos réserves'} parent={at ? `/ajouter/${at.date}/${at.meal}` : '/reserves'} />
      {status.kind === 'scanning' && (
        <>
          <Camera onCode={(code) => void search(code)} />
          <form className="card form" onSubmit={(e) => { e.preventDefault(); submit(); }}>
            <Field label="Ou tapez les chiffres du code" value={typed} onChange={setTyped} error={invalid && 'Ce code n’est pas valide : vérifiez les 8 ou 13 chiffres.'} />
            <button type="submit" className="btn soft"><Icon name="search" size={20} />Chercher</button>
          </form>
          <p className="note">Seul le code-barres est envoyé à Open Food Facts, une base publique et collaborative. Votre journal et vos réserves restent sur ce téléphone.</p>
        </>
      )}
      {status.kind === 'searching' && <p role="status" className="card">Recherche du produit {status.code}…</p>}
      {status.kind === 'missing' && (
        <section role="status" className="card form">
          <h2>Produit inconnu</h2>
          <p>Le code {status.code} n’est pas dans Open Food Facts. Créez l’aliment avec les valeurs de l’étiquette : il sera reconnu au prochain scan.</p>
          <button type="button" className="btn primary" onClick={() => complete({ barcode: status.code, name: '' })}>Créer l’aliment</button>
          {common}
          {again}
        </section>
      )}
      {status.kind === 'partial' && (
        <section role="status" className="card form">
          <h2>{status.draft.name || 'Produit sans nom'}</h2>
          <p>La fiche de ce produit est incomplète ou incohérente. Vérifiez-la avec l’étiquette.</p>
          <button type="button" className="btn primary" onClick={() => complete(status.draft)}>Compléter la fiche</button>
          {common}
          {again}
        </section>
      )}
      {status.kind === 'failed' && (
        <section role="alert" className="card form">
          <h2>Recherche impossible</h2>
          <p>Vérifiez votre connexion. Hors connexion, seuls les produits déjà scannés sont reconnus.</p>
          <button type="button" className="btn primary" onClick={() => void search(status.code)}>Réessayer</button>
          <button type="button" className="btn outline" onClick={() => complete({ barcode: status.code, name: '' })}>Créer l’aliment</button>
          {common}
          {again}
        </section>
      )}
    </main>
  );
}
