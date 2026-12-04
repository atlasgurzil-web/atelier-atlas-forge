import { useEffect } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, Hammer } from 'lucide-react';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page introuvable (404) | Atlas Forge';
    document.querySelector<HTMLMetaElement>('meta[name="robots"]')?.setAttribute('content', 'noindex, nofollow');
  }, []);

  return (
    <main className="not-found-page">
      <div className="not-found-brand">
        <span className="brand-symbol"><span></span><span></span><span></span></span>
        <span className="brand-name">ATLAS<span>FORGE</span></span>
      </div>
      <div className="not-found-content">
        <span className="not-found-icon"><Hammer size={24}/></span>
        <span className="tag">ERREUR 404 · PAGE INTROUVABLE</span>
        <h1 className="display">Cette page n’est<br/>pas à l’atelier.</h1>
        <p>Le lien a peut-être changé. Revenez à l’accueil pour retrouver les démonstrations.</p>
        <Link href="/" className="btn btn-dark"><ArrowLeft size={15}/> Retourner à Atlas Forge</Link>
      </div>
      <span className="not-found-code mono">AF—404 / FIN DE PISTE</span>
    </main>
  );
}
