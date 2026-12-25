import { useState } from 'react';
import { readMuscu } from '../muscu';
import { back } from '../router';
import { IconButton } from '../ui';

const hasSessions = () => {
  const data = readMuscu() as { history?: unknown } | null;
  return Array.isArray(data?.history) && data.history.length > 0;
};

/** L'application Muscu dans un cadre : sur iPhone, c'est ce qui lui fait partager ses données avec celle-ci. */
export function MuscuScreen() {
  const [help, setHelp] = useState(() => !hasSessions());
  return (
    <main className="muscu">
      <header className="page-header">
        <IconButton icon="back" label="Revenir au journal" tone="white" onClick={() => back('/')} />
        <h1>Muscu</h1>
      </header>
      {help && (
        <section className="muscu-help">
          <p>Vos séances sont dans l’ancienne icône Muscu ? Dans l’ancienne : Profil, « Exporter mes données ». Puis ici : Profil, « Importer une sauvegarde ».</p>
          <button type="button" className="link" onClick={() => setHelp(false)}>Compris</button>
        </section>
      )}
      <iframe title="Application Muscu" src="../app_muscu/" />
    </main>
  );
}
