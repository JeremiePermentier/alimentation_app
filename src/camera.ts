let asked: Promise<MediaStream> | null = null;

async function request(): Promise<MediaStream> {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('indisponible');
  return navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } });
}

/**
 * À appeler dans l'appui qui ouvre le scan, avant de changer de page. Après un scan, Safari sur iPhone garde l'autorisation
 * dix minutes si la caméra est demandée pendant un appui, mais une seule si elle l'est une fois la page affichée.
 */
export function askCamera() {
  asked = request();
  // L'erreur est montrée par la page de scan.
  asked.catch(() => {});
}

/** La caméra demandée par l'appui, sinon une nouvelle demande. À arrêter par celui qui la reçoit. */
export function takeCamera(): Promise<MediaStream> {
  const stream = asked ?? request();
  asked = null;
  return stream;
}
