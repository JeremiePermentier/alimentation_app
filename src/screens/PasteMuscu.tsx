import { useState } from 'react';
import { toKey } from '../domain/dates';
import { readPaste } from '../domain/muscu';
import { getState, update } from '../store';
import { Icon } from '../ui';

const HELP = 'Rien à coller. Dans Muscu, touchez « Copier pour Alimentation » à la fin de la séance ou dans le profil, puis revenez ici.';

export function PasteMuscu() {
  const [message, setMessage] = useState('');
  const [manual, setManual] = useState(false);
  const receive = (text: string) => {
    const result = readPaste(getState(), text, toKey(new Date()));
    if (!result) return setMessage(HELP);
    if (result.state !== getState()) update(() => result.state);
    setMessage(result.message);
    setManual(false);
  };
  const paste = async () => {
    let text: string;
    try {
      text = await navigator.clipboard.readText();
    } catch {
      // Lecture refusée ou « Coller » non touché : on propose un champ où coller soi-même.
      setMessage('Le téléphone n’a pas donné accès au texte copié. Réessayez en touchant « Coller », ou collez-le ci-dessous.');
      setManual(true);
      return;
    }
    receive(text);
  };
  return (
    <>
      <button type="button" className="row row-main" onClick={() => void paste()}>
        <span className="grow"><b>Coller ma séance</b><small>Copiée depuis l’application Muscu</small></span><Icon name="paste" />
      </button>
      {message && <p role="status" className="note paste-note">{message}</p>}
      {manual && <textarea className="paste-field" rows={2} aria-label="Séance copiée" placeholder="Collez ici" value="" onChange={(e) => receive(e.target.value)} />}
    </>
  );
}
