import { useMemo, useState } from 'react';
import { getLetterByRecipient } from './data/letters';
import { getPreviewFlags } from './lib/preview';
import PhoneShell from './components/PhoneShell';
import HomeHub from './components/HomeHub';
import PostcardExperience from './components/PostcardExperience';
import EnvelopeExperience from './components/EnvelopeExperience';
import HugCard from './components/HugCard';
import LetterUnavailable from './components/LetterUnavailable';

/**
 * Flujo: home | postcard | envelope | hug
 * Destinatario: ?para=ximena (slug del nombre) — también acepta amistad02…
 * Sin ?para= → carta no disponible (evita mezclar destinatarios).
 * Preview: ?preview=iphone[&debugLayout=true]
 */
export default function App() {
  const { letter, recipientId, previewIphone, debugLayout, initialView, startReading } =
    useMemo(() => {
      const params = new URLSearchParams(window.location.search);
      const id = params.get('para');
      const vista = (params.get('vista') || '').toLowerCase();
      const flags = getPreviewFlags(window.location.search);
      return {
        recipientId: id,
        letter: getLetterByRecipient(id),
        initialView:
          vista === 'carta' || vista === 'sobre' || vista === 'envelope'
            ? 'envelope'
            : vista === 'postal' || vista === 'postcard'
              ? 'postcard'
              : vista === 'abrazo' || vista === 'hug'
                ? 'hug'
                : 'home',
        startReading: vista === 'carta' || params.get('leer') === '1',
        ...flags,
      };
    }, []);

  const [view, setView] = useState(initialView);

  const goHome = () => setView('home');

  const shell = (screen) => (
    <PhoneShell previewIphone={previewIphone} debugLayout={debugLayout}>
      {screen}
    </PhoneShell>
  );

  if (!letter) {
    return shell(<LetterUnavailable recipientId={recipientId} />);
  }

  let screen = (
    <HomeHub
      letter={letter}
      onOpenPostcard={() => setView('postcard')}
      onOpenEnvelope={() => setView('envelope')}
    />
  );

  if (view === 'postcard') {
    screen = <PostcardExperience letter={letter} onBack={goHome} />;
  } else if (view === 'envelope') {
    screen = (
      <EnvelopeExperience
        letter={letter}
        startReading={startReading}
        onOpenHug={() => setView('hug')}
      />
    );
  } else if (view === 'hug') {
    screen = <HugCard letter={letter} onBack={goHome} />;
  }

  return shell(screen);
}
