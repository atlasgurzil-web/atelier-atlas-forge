import { Link } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';

function LegalLayout({
  kicker,
  title,
  updatedAt,
  children,
}: {
  kicker: string;
  title: string;
  updatedAt: string;
  children: ReactNode;
}) {
  return (
    <div className="legal-shell">
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>
      <header className="portfolio-header">
        <Link href="/" aria-label="Atlas Forge, accueil">
          <span className="brand-mark">
            <span className="brand-symbol">
              <span></span>
              <span></span>
              <span></span>
            </span>
            <span className="brand-name">
              ATLAS<span>FORGE</span>
            </span>
          </span>
        </Link>
        <Link href="/" className="header-cta">
          <ArrowLeft size={15} /> Retour à l’accueil
        </Link>
      </header>
      <main id="main-content" className="legal-main">
        <span className="tag">{kicker}</span>
        <h1 className="display">{title}</h1>
        <p className="legal-meta mono">Dernière mise à jour : {updatedAt}</p>
        {children}
      </main>
      <footer className="portfolio-footer">
        <Link href="/" aria-label="Atlas Forge, accueil">
          <span className="brand-mark inverse">
            <span className="brand-symbol">
              <span></span>
              <span></span>
              <span></span>
            </span>
            <span className="brand-name">
              ATLAS<span>FORGE</span>
            </span>
          </span>
        </Link>
        <nav className="footer-legal" aria-label="Informations légales">
          <Link href="/mentions-legales">Mentions légales</Link>
          <Link href="/politique-confidentialite">Confidentialité</Link>
          <Link href="/politique-cookies">Cookies</Link>
          <Link href="/accessibilite">Accessibilité</Link>
        </nav>
        <span className="mono">© ATLAS FORGE · 2026</span>
      </footer>
    </div>
  );
}

export function MentionsLegales() {
  return (
    <LegalLayout kicker="Informations réglementaires · LCEN" title="Mentions légales" updatedAt="04 décembre 2026">
      <div className="legal-notice">
        <strong>Note importante sur les démonstrations :</strong> Les six boutiques présentées sous les routes{' '}
        <code>/demo/*</code> (serrurier, peintre, électricien, charpentier, solaire, chauffagiste) sont des maquettes
        interactives purement fictives. Les produits, tarifs, zones d’intervention et parcours de commande sont simulés
        et sans effet réel.
      </div>

      <section className="legal-section">
        <h2>1. Éditeur du site</h2>
        <p>
          Le site <strong>atelier.atlasforge.space</strong> est édité par <strong>Atlas Forge</strong> :
        </p>
        <ul>
          <li>Responsable de la publication : [À COMPLÉTER : Nom et prénom / Raison sociale]</li>
          <li>Statut juridique : [À COMPLÉTER : Micro-entreprise / SAS / EI]</li>
          <li>SIREN / SIRET : [À COMPLÉTER : Numéro SIREN / SIRET]</li>
          <li>Adresse : [À COMPLÉTER : Adresse professionnelle]</li>
          <li>
            Courriel : <a href="mailto:Atelier.atlasforge@gmail.com">Atelier.atlasforge@gmail.com</a>
          </li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>2. Hébergement</h2>
        <p>
          Le site est hébergé par <strong>Vercel Inc.</strong>, 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.
          Site web :{' '}
          <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">
            vercel.com
          </a>
          .
        </p>
      </section>

      <section className="legal-section">
        <h2>3. Propriété intellectuelle</h2>
        <p>
          L’ensemble des contenus présents sur ce site (textes, structure, code source, charte graphique, visuels et
          marque Atlas Forge) est protégé par le droit d’auteur et la propriété intellectuelle. Toute reproduction ou
          représentation sans autorisation préalable est interdite.
        </p>
      </section>
    </LegalLayout>
  );
}

export function PolitiqueConfidentialite() {
  return (
    <LegalLayout
      kicker="Protection des données · RGPD"
      title="Politique de confidentialité"
      updatedAt="04 décembre 2026"
    >
      <div className="legal-notice">
        <strong>Architecture Privacy by Design :</strong> Ce site vitrine ne collecte aucune donnée à votre insu,
        n’utilise aucun traceur publicitaire, ne dépose aucun cookie non essentiel et héberge localement l’ensemble de
        ses polices typographiques (aucun transfert d’adresse IP vers des régies ou polices tierces).
      </div>

      <section className="legal-section">
        <h2>1. Responsable du traitement</h2>
        <p>
          Le responsable du traitement des données est l’éditeur du site Atlas Forge, joignable à l’adresse :{' '}
          <a href="mailto:Atelier.atlasforge@gmail.com">Atelier.atlasforge@gmail.com</a>.
        </p>
      </section>

      <section className="legal-section">
        <h2>2. Données traitées, finalités et bases légales</h2>
        <ul>
          <li>
            <strong>Prise de contact par courriel :</strong> Lorsque vous cliquez sur le lien de contact pour envoyer un
            message à <code>Atelier.atlasforge@gmail.com</code>, votre adresse e-mail et le contenu de votre message sont
            traités sur la base de l’exécution de mesures précontractuelles ou de l’intérêt légitime afin de répondre à
            votre demande. Conservation maximale : 3 ans après le dernier contact sans suite commerciale.
          </li>
          <li>
            <strong>Journaux techniques d’hébergement (logs serveur) :</strong> L’hébergeur Vercel traite techniquement
            les requêtes HTTP (adresse IP, horodatage, navigateur) sur la base de l’intérêt légitime pour assurer la
            sécurité, la disponibilité et la protection contre les abus.
          </li>
          <li>
            <strong>Panier des démonstrations :</strong> Le panier simulé sur les pages <code>/demo/*</code> fonctionne
            exclusivement en mémoire vive dans votre navigateur ; aucune donnée n’est envoyée à un serveur ni conservée.
          </li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>3. Sous-traitants et transferts hors Union européenne</h2>
        <p>
          L’hébergement est assuré par Vercel Inc. (États-Unis), encadré par les garanties conformes au RGPD (Clauses
          Contractuelles Types de la Commission européenne et Data Privacy Framework).
        </p>
      </section>

      <section className="legal-section">
        <h2>4. Vos droits (RGPD)</h2>
        <p>
          Conformément au Règlement (UE) 2016/679 (RGPD) et à la loi Informatique et Libertés, vous disposez des droits
          d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité de vos données. Pour les
          exercer, écrivez à <a href="mailto:Atelier.atlasforge@gmail.com">Atelier.atlasforge@gmail.com</a>.
        </p>
        <p>
          Vous disposez également du droit d’introduire une réclamation auprès de la{' '}
          <strong>CNIL</strong> (Commission Nationale de l’Informatique et des Libertés) :{' '}
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
            www.cnil.fr
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}

export function PolitiqueCookies() {
  return (
    <LegalLayout kicker="Directive ePrivacy · CNIL" title="Politique relative aux cookies" updatedAt="04 décembre 2026">
      <section className="legal-section">
        <h2>1. Absence de cookies publicitaires et de mesure d’audience</h2>
        <p>
          Le site <strong>atelier.atlasforge.space</strong> n’utilise aucun cookie publicitaire, aucun traceur de réseaux
          sociaux et aucun outil de suivi analytique déposant des traceurs sur votre terminal. Conformément aux
          recommandations de la CNIL, aucun bandeau de consentement n’est donc nécessaire lors de votre navigation.
        </p>
      </section>

      <section className="legal-section">
        <h2>2. Stockage technique strictement nécessaire</h2>
        <p>
          Seules les fonctionnalités techniques indispensables à l’affichage des pages et à la sécurité du transport HTTPS
          sont mises en œuvre. Le panier interactif des pages de démonstration repose uniquement sur l’état temporaire
          de la page en cours et est réinitialisé dès la fermeture ou le rechargement de l’onglet.
        </p>
      </section>
    </LegalLayout>
  );
}

export function Accessibilite() {
  return (
    <LegalLayout
      kicker="Inclusion numérique · WCAG 2.2 AA / RGAA"
      title="Déclaration d’accessibilité"
      updatedAt="04 décembre 2026"
    >
      <section className="legal-section">
        <h2>1. Engagement d’accessibilité</h2>
        <p>
          Atlas Forge s’engage à rendre son site accessible conformément aux standards internationaux{' '}
          <strong>WCAG 2.2 niveau AA</strong> et aux bonnes pratiques du <strong>RGAA</strong>.
        </p>
        <ul>
          <li>Navigation complète au clavier (lien d’évitement, états de focus visibles, fermeture des modales par Échap).</li>
          <li>Respect de la préférence système de réduction des animations (<code>prefers-reduced-motion</code>).</li>
          <li>Contrastes typographiques vérifiés et zoom mobile activé sans restriction.</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>2. Signaler un défaut d’accessibilité</h2>
        <p>
          Si vous rencontrez une difficulté pour accéder à un contenu ou à une fonctionnalité, merci de nous contacter à{' '}
          <a href="mailto:Atelier.atlasforge@gmail.com">Atelier.atlasforge@gmail.com</a> afin que nous puissions vous
          proposer une alternative accessible.
        </p>
      </section>
    </LegalLayout>
  );
}
