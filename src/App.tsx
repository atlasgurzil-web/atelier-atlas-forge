import { useEffect, useMemo, useRef, useState } from 'react';
import { ErrorBoundary } from '@/components/error-boundary';
import NotFound from '@/pages/not-found';
import { Accessibilite, MentionsLegales, PolitiqueConfidentialite, PolitiqueCookies } from '@/pages/legal';
import { Route, Switch, useLocation, Router as WouterRouter, Link } from 'wouter';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Copy, Hammer, Menu, Minus, Plus, ShoppingBag, X, Wrench, Zap, Sun, Paintbrush, Flame, ShieldCheck, Truck, CircleHelp, LockKeyhole, PackageCheck, Sparkles } from 'lucide-react';

const demos = [
  { slug:'serrurier', trade:'Serrurier', label:'Serrurerie & sécurité', title:'La sécurité, sans compromis.', subtitle:'Des serrures bien posées. Des conseils clairs. Un artisan à votre porte quand il le faut.', image:'/locksmith.webp', ink:'#27382f', accent:'#c69a57', pale:'#ece8da', category:'Sécurité', location:'Zone d’intervention', intro:'Une porte qui ferme bien, c’est déjà l’esprit tranquille.', icon:LockKeyhole, items:[['Cylindre européen renforcé','Protection quotidienne, carte de propriété incluse.','69,00 €','Sécurité'],['Serrure multipoints 3 points','Fermeture sûre pour porte d’entrée.','189,00 €','Serrures'],['Verrou de sûreté en laiton','Un complément solide, finition laiton brossé.','48,00 €','Verrous'],['Poignée blindée','Protection du cylindre et prise en main confortable.','96,00 €','Accessoires']] },
  { slug:'peintre', trade:'Peintre', label:'Peinture & finitions', title:'La bonne couleur. Le bon geste.', subtitle:'Peinture intérieure, finitions soignées et conseils couleur pour faire respirer vos pièces.', image:'/painter.webp', ink:'#473730', accent:'#bc6c49', pale:'#f1e4d7', category:'Peinture', location:'Zone d’intervention', intro:'Des murs qui vous ressemblent, préparés comme il faut.', icon:Paintbrush, items:[['Peinture mate velours · 2,5 L','Teinte profonde, application régulière, faible odeur.','42,00 €','Peintures'],['Sous-couche multi-supports','La base fiable pour une finition qui tient.','29,00 €','Préparation'],['Kit de préparation murale','Enduit, abrasif et couteau à enduire.','34,00 €','Outils'],['Échantillons couleur · lot de 5','Testez les nuances à la lumière de chez vous.','12,00 €','Peintures']] },
  { slug:'electricien', trade:'Électricien', label:'Électricité & rénovation', title:'Le courant passe. Tout simplement.', subtitle:'Installation, rénovation et dépannage électrique avec un travail net et lisible.', image:'/electrician.webp', ink:'#293c49', accent:'#cf8e4d', pale:'#e5ebea', category:'Électricité', location:'Zone d’intervention', intro:'Une installation claire, sécurisée et pensée pour durer.', icon:Zap, items:[['Prise double avec terre','Appareillage sobre, finition blanc mat.','18,50 €','Appareillage'],['Détecteur de fumée connecté','Alerte sonore et suivi de batterie.','36,00 €','Sécurité'],['Kit éclairage encastré · 3 spots','Lumière chaude réglable, montage discret.','64,00 €','Éclairage'],['Tableau modulaire 2 rangées','Une base propre pour une rénovation complète.','115,00 €','Tableaux']] },
  { slug:'charpentier', trade:'Charpentier', label:'Charpente & menuiserie', title:'Le bois juste. Le trait précis.', subtitle:'Charpente, agencement et pièces sur mesure façonnées dans le respect de la matière.', image:'/carpenter.webp', ink:'#384334', accent:'#b47845', pale:'#ece8dc', category:'Bois & atelier', location:'Zone d’intervention', intro:'Le bois a son caractère. Le travail aussi.', icon:Hammer, items:[['Huile de finition naturelle · 1 L','Protège et révèle le veinage des bois intérieurs.','32,00 €','Finition'],['Équerre de charpentier','Acier robuste, graduations gravées.','24,00 €','Outils'],['Planche de chêne massif','Bois local sélectionné, épaisseur 27 mm.','58,00 €','Bois'],['Kit d’assemblage traditionnel','Chevilles et gabarit pour assemblage propre.','39,00 €','Atelier']] },
  { slug:'solaire', trade:'Solaire', label:'Solaire & autoconsommation', title:'Le soleil au travail. Chez vous.', subtitle:'Étude, pose et suivi de votre installation solaire, sans promesse floue sur vos économies.', image:'/solar.webp', ink:'#354448', accent:'#bd8d43', pale:'#e6e9e4', category:'Énergie solaire', location:'Zone d’intervention', intro:'Produire une part de son énergie, avec les bons repères.', icon:Sun, items:[['Panneau photovoltaïque 430 Wc','Module haute performance, cadre noir élégant.','179,00 €','Panneaux'],['Micro-onduleur individuel','Suivi indépendant de la production du module.','118,00 €','Onduleurs'],['Passerelle de suivi énergie','Visualisez votre production en temps réel.','89,00 €','Suivi'],['Batterie domestique 5 kWh','Stockez le surplus pour vos usages du soir.','2 390,00 €','Stockage']] },
  { slug:'chauffagiste', trade:'Chauffagiste', label:'Chauffage & confort', title:'Le confort, bien réglé.', subtitle:'Entretien, dépannage et installation de chauffage pour une maison confortable toute l’année.', image:'/heating.webp', ink:'#433a32', accent:'#b65d43', pale:'#efe6de', category:'Chauffage', location:'Zone d’intervention', intro:'Des installations bien dimensionnées, un confort sans surprise.', icon:Flame, items:[['Thermostat programmable','Réglez vos plages de chauffe simplement.','84,00 €','Régulation'],['Tête thermostatique','Ajustement précis pour chaque pièce.','26,00 €','Radiateurs'],['Filtre magnétique chauffage','Protège le circuit des boues et particules.','96,00 €','Entretien'],['Kit entretien chaudière','Les indispensables pour un contrôle annuel.','39,00 €','Entretien']] },
] as const;
type Demo = typeof demos[number];
type Cart = Record<number, number>;

const BASE_URL = 'https://atelier.atlasforge.space';

function usePageMetadata(
  title: string,
  description: string,
  options?: { path?: string; robots?: string; jsonLd?: Record<string, unknown> | Record<string, unknown>[] },
) {
  const path = options?.path ?? '/';
  const robots = options?.robots ?? 'index, follow';
  const jsonLdString = options?.jsonLd ? JSON.stringify(options.jsonLd) : '';

  useEffect(() => {
    const canonicalUrl = `${BASE_URL}${path === '/' ? '/' : path}`;
    document.title = title;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector<HTMLMetaElement>('meta[name="robots"]')?.setAttribute('content', robots);
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
    document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')?.setAttribute('content', title);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')?.setAttribute('content', description);

    const existingScript = document.getElementById('page-jsonld');
    if (jsonLdString) {
      const script = existingScript ?? document.createElement('script');
      script.id = 'page-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = jsonLdString;
      if (!existingScript) document.head.appendChild(script);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, path, robots, jsonLdString]);
}

function Mark({ inverse=false }: {inverse?:boolean}) {
  return <span className={`brand-mark ${inverse?'inverse':''}`}><span className="brand-symbol"><span></span><span></span><span></span></span><span className="brand-name">ATLAS<span>FORGE</span></span></span>;
}
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="portfolio-header">
      <Link href="/" aria-label="Atlas Forge, accueil" data-testid="link-home">
        <Mark />
      </Link>
      <nav id="portfolio-nav" className={`portfolio-nav ${menuOpen ? 'open' : ''}`}>
        <a href="#methode" onClick={() => setMenuOpen(false)}>Notre approche</a>
        <a href="#demos" onClick={() => setMenuOpen(false)}>Les démonstrations</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Parlons de votre site <ArrowUpRight size={14} /></a>
      </nav>
      <a href="#demos" className="header-cta" data-testid="link-explore">Voir les exemples <ArrowRight size={15} /></a>
      <button
        type="button"
        className="mobile-menu"
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-controls="portfolio-nav"
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        data-testid="button-mobile-menu"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Portfolio() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('Atelier.atlasforge@gmail.com');
      setCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  usePageMetadata(
    'Atlas Forge | Sites web pour artisans',
    'Atlas Forge crée des sites web clairs et utiles pour les artisans. Explorez six boutiques de démonstration pour les métiers manuels.',
    {
      path: '/',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Atlas Forge',
          url: `${BASE_URL}/`,
          inLanguage: 'fr-FR',
        },
        {
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          name: 'Atlas Forge',
          url: `${BASE_URL}/`,
          email: 'Atelier.atlasforge@gmail.com',
          description: 'Studio web indépendant créant des sites clairs et utiles pour les artisans.',
          areaServed: 'FR',
        },
      ],
    },
  );
  return <main id="main-content" className="portfolio grain">
    <a href="#main-content" className="skip-link">Aller au contenu principal</a>
    <Header/>
    <section className="hero">
      <div className="hero-copy">
        <div className="tag hero-kicker"><span className="red-dot"></span> Studio web indépendant</div>
        <h1 className="display">Votre métier<br/>mérite <em>mieux</em><br/>qu’une page web.</h1>
        <p className="hero-lede">Nous façonnons des sites clairs et utiles pour les artisans qui font du travail sérieux. Un bon outil pour montrer votre savoir-faire et faire venir les bons projets.</p>
        <div className="hero-actions"><a href="#demos" className="btn btn-red" data-testid="link-hero-demos">Explorer les démonstrations <ArrowRight size={16}/></a><a href="#methode" className="text-link">Notre façon de faire <ArrowDownRight size={16}/></a></div>
        <div className="hero-foot"><span className="mono">INDÉPENDANT · À TAILLE HUMAINE</span><span className="hero-rule"></span><span className="mono">PENSÉ POUR LE TERRAIN</span></div>
      </div>
      <div className="hero-visual"><img src="/forge-workshop.webp" alt="Outils et plans posés sur un établi d’atelier" width={760} height={760} fetchPriority="high" decoding="async" /><div className="image-index mono">ATELIER WEB — 01 / 06</div><div className="hero-note"><span className="note-mark">01</span><span>Le geste d’abord.<br/>Le site à sa mesure.</span></div><div className="vertical-label mono">ATLAS FORGE · STUDIO DE FABRICATION WEB</div></div>
      <span className="hero-number mono">AF—26</span>
    </section>
    <section className="manifesto" id="methode"><div className="manifesto-label tag">Ce qu’on fabrique</div><h2 className="display">Un site qui travaille<br/>aussi bien que <i>vous.</i></h2><div className="manifesto-bottom"><p>Pas de grand discours d’agence. Un site pensé autour de votre métier, vos services et les questions que vos clients se posent avant de vous appeler.</p><div className="manifesto-stamp"><Wrench size={24}/><span>DU CONCRET,<br/>BIEN FAIT.</span></div></div></section>
    <section className="offer-grid"><div className="offer-intro"><span className="tag">Un atelier, pas une usine</span><h2 className="display">Votre savoir-faire<br/>en pleine lumière.</h2><p>On part de votre quotidien : les chantiers, les questions fréquentes, les bons gestes. Puis on construit une vitrine digitale qui vous ressemble et aide vos clients à passer à l’action.</p><a href="#contact" className="line-link">Comment on travaille <ArrowRight size={14}/></a></div><div className="offer-points"><article><b>01</b><div><h3>Une image juste</h3><p>Des mots et des visuels qui racontent votre vraie manière de travailler.</p></div><ArrowUpRight size={16}/></article><article><b>02</b><div><h3>Des demandes mieux cadrées</h3><p>Services, zone d’intervention et étapes visibles dès le premier regard.</p></div><ArrowUpRight size={16}/></article><article><b>03</b><div><h3>Un outil à vous</h3><p>Simple à consulter sur mobile, facile à faire évoluer quand votre activité bouge.</p></div><ArrowUpRight size={16}/></article></div></section>
    <section className="demo-section" id="demos"><div className="section-head"><div><span className="tag">Six métiers. Six directions.</span><h2 className="display">Entrez dans l’atelier.</h2></div><p>Chaque démonstration est une piste sur mesure : une identité, une manière de raconter le métier, des outils pensés pour ses clients.</p></div><div className="demo-grid">{demos.map((d,i)=><Link href={`/demo/${d.slug}`} className={`demo-card demo-${d.slug}`} key={d.slug} data-testid={`link-demo-${d.slug}`}><div className="demo-card-image"><img src={d.image} alt={`Exemple de site pour le métier de ${d.trade.toLowerCase()}`} width={1001} height={1024} loading="lazy" decoding="async" /><span className="demo-counter mono">0{i+1} / 06</span><span className="demo-arrow"><ArrowUpRight size={18}/></span></div><div className="demo-card-copy"><div><span className="tag">{d.label}</span><h3 className="display">{d.trade}</h3></div><p>{d.intro}</p></div></Link>)}</div></section>
    <section className="contact-band" id="contact"><div className="contact-top"><span className="tag">Le premier pas est simple</span><span className="mono">PAS DE FORMULAIRE QUI SE PERD</span></div><h2 className="display">Vous avez un métier.<br/>On a des idées.</h2><p>Pour parler d’un site pour votre activité, écrivez à <a href="mailto:Atelier.atlasforge@gmail.com">Atelier.atlasforge@gmail.com</a>. Le bouton prépare un courriel dans votre messagerie ; vous pourrez le vérifier et l’envoyer vous-même.</p><div className="contact-actions"><a className="btn btn-dark" href="mailto:Atelier.atlasforge@gmail.com?subject=Demande%20de%20site%20web%20-%20Atlas%20Forge&body=Bonjour%20Atlas%20Forge%2C%0A%0AJe%20souhaite%20parler%20d%E2%80%99un%20site%20web%20pour%20mon%20activit%C3%A9.%0A%0A" data-testid="button-inquiry">Écrire à Atlas Forge <ArrowUpRight size={16}/></a><button type="button" className="btn btn-outline contact-copy-btn" onClick={handleCopyEmail} data-testid="button-copy-email">{copied ? <><Check size={15}/> Adresse copiée</> : <><Copy size={15}/> Copier l’adresse</>}</button></div><svg className="contact-ornament" aria-hidden="true" width="420" height="240" viewBox="0 0 420 240"><text x="0" y="220" fill="currentColor" fontFamily="var(--app-font-serif)" fontWeight="800" fontSize="300" letterSpacing="-30">AF</text></svg></section>
    <footer className="portfolio-footer"><Link href="/" aria-label="Atlas Forge, accueil"><Mark inverse/></Link><span className="mono">UN SITE QUI A DU MÉTIER.</span><nav className="footer-legal" aria-label="Informations légales"><Link href="/mentions-legales">Mentions légales</Link><Link href="/politique-confidentialite">Confidentialité</Link><Link href="/politique-cookies">Cookies</Link><Link href="/accessibilite">Accessibilité</Link></nav><span className="mono">© ATLAS FORGE · 2026</span></footer>
  </main>;
}

function DemoSite({d}:{d:Demo}) {
  usePageMetadata(
    `${d.trade} — exemple de site | Atlas Forge`,
    `Découvrez une maquette de boutique pour ${d.trade.toLowerCase()}, créée par Atlas Forge. Les produits, zones et tarifs sont fictifs.`,
    {
      path: `/demo/${d.slug}`,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Atlas Forge', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: d.trade, item: `${BASE_URL}/demo/${d.slug}` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Comment se passe un premier échange ?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'On fait le point sur votre besoin, les contraintes du lieu et le résultat attendu avant de proposer une solution.',
              },
            },
            {
              '@type': 'Question',
              name: 'Le devis est-il gratuit ?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Chaque projet est différent. Cette démonstration ne propose pas de devis réel ; un vrai site permettrait de cadrer les demandes directement.',
              },
            },
            {
              '@type': 'Question',
              name: 'Les produits affichés sont-ils disponibles ?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Non. Les références et tarifs sont fictifs et servent uniquement à montrer une boutique en ligne possible.',
              },
            },
          ],
        },
      ],
    },
  );
  const [cart,setCart]=useState<Cart>({});
  const [cartOpen,setCartOpen]=useState(false);
  const [checkout,setCheckout]=useState(false);
  const [category,setCategory]=useState('Tout voir');
  const [menuOpen,setMenuOpen]=useState(false);
  const [faq,setFaq]=useState<number|null>(null);
  const cartTriggerRef = useRef<HTMLButtonElement>(null);
  const closeCart = () => {
    setCartOpen(false);
    setCheckout(false);
    cartTriggerRef.current?.focus();
  };
  useEffect(() => {
    if (!cartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cartOpen]);
  const Icon=d.icon;
  const totalCount=Object.values(cart).reduce((sum,n)=>sum+n,0);
  const total=useMemo(()=>d.items.reduce((sum,item,i)=>sum+(cart[i]||0)*parseFloat(item[2].replace(' €','').replace('.','').replace(',','.')),0),[cart,d.items]);
  const categories=['Tout voir',...Array.from(new Set(d.items.map(item=>item[3])))];
  const filtered=d.items.map((item,index)=>({item,index})).filter(({item})=>category==='Tout voir'||item[3]===category);
  const add=(i:number)=>setCart(old=>({...old,[i]:(old[i]||0)+1}));
  const remove=(i:number)=>setCart(old=>{const next={...old}; if((next[i]||0)<=1)delete next[i];else next[i]--;return next});
  const fmt=(n:number)=>n.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
  return <main id="main-content" className="shop-shell" style={{'--trade-ink':d.ink,'--trade-accent':d.accent,'--trade-pale':d.pale} as CSSProperties}>
     <a href="#main-content" className="skip-link">Aller au contenu principal</a>
     <div className="demo-ribbon"><Sparkles size={12}/> Site fictif · Zones et tarifs à adapter · Commandes désactivées <Link href="/" className="demo-home-link">Retour à Atlas Forge <ArrowRight size={12}/></Link></div>
    <div className="shop-topline"><span><Icon size={13}/> {d.category} <span className="topline-sep">·</span> {d.location}</span><span className="hide-mobile">DEMO INTERACTIVE — PANIER LOCAL</span></div>
    <header className="shop-header"><Link href={`/demo/${d.slug}`} className="shop-brand"><span className="shop-emblem"><Icon size={20}/></span><span className="shop-brand-copy"><strong>{d.trade.toUpperCase()}<br/><small>ATELIER & CONSEIL</small></strong></span></Link><nav className={`shop-nav ${menuOpen?'open':''}`}><a href="#savoir-faire" onClick={()=>setMenuOpen(false)}>Le métier</a><a href="#boutique" onClick={()=>setMenuOpen(false)}>La boutique</a><a href="#projets" onClick={()=>setMenuOpen(false)}>Réalisations</a><a href="#contact-demo" onClick={()=>setMenuOpen(false)}>Demander un devis <ArrowUpRight size={13}/></a></nav><div className="shop-actions"><button ref={cartTriggerRef} className="shop-button cart-trigger" onClick={()=>setCartOpen(true)} data-testid="button-open-cart" aria-label={`Ouvrir le panier, ${totalCount} article${totalCount===1?'':'s'}`}><ShoppingBag size={16}/> Panier <span className="cart-count">{totalCount}</span></button><button className="shop-mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">{menuOpen?<X/>:<Menu/>}</button></div></header>
    <section className="shop-hero"><div className="shop-hero-copy"><span className="tag"><span className="tiny-square"></span> {d.label} · {d.location}</span><h1 className="display">{d.title}</h1><p>{d.subtitle}</p><div className="shop-hero-actions"><a href="#contact-demo" className="trade-btn">Parler de votre projet <ArrowRight size={15}/></a><a href="#boutique" className="trade-text-link">Voir la boutique <ArrowDownRight size={15}/></a></div><div className="shop-hero-proof"><span><ShieldCheck size={16}/> Conseils sans détour</span><span><PackageCheck size={16}/> Travail propre</span></div></div><div className="shop-hero-image"><img src={d.image} alt={`Travail de ${d.trade.toLowerCase()} en situation`} width={1001} height={1024} fetchPriority="high" decoding="async" /><span className="photo-caption mono">LE GESTE JUSTE, À CHAQUE ÉTAPE</span><div className="photo-seal"><Icon size={21}/><span>FAIT<br/>SÉRIEUX</span></div></div></section>
     <div className="benefit-strip"><div><ShieldCheck/><span><b>Du conseil avant tout</b><small>Le bon choix, pas le plus cher.</small></span></div><div><Truck/><span><b>Intervention locale</b><small>{d.location}</small></span></div><div><Wrench/><span><b>Un travail soigné</b><small>Chaque détail compte.</small></span></div></div>
    <section className="craft-section" id="savoir-faire"><div className="craft-image"><img src={d.image} alt="Détail d’un chantier réalisé avec soin" width={1001} height={1024} loading="lazy" decoding="async" /><span className="craft-index mono">LE MÉTIER EN PRATIQUE / 01</span></div><div className="craft-copy"><span className="tag">Du bon travail, ça se voit</span><h2 className="display">{d.intro}</h2><p>On prend le temps de comprendre votre besoin, de vous expliquer les options et de laisser un chantier net. Une méthode simple : écouter, faire juste, vérifier.</p><div className="craft-details"><div><span>01</span><b>Échange clair</b><small>On pose les bonnes questions.</small></div><div><span>02</span><b>Geste maîtrisé</b><small>Le travail suit les règles de l’art.</small></div><div><span>03</span><b>Finition propre</b><small>On contrôle avant de partir.</small></div></div><a href="#contact-demo" className="line-link">Parler de votre besoin <ArrowRight size={14}/></a></div></section>
    <section className="shop-products" id="boutique"><div className="product-heading"><div><span className="tag">Sélection de l’atelier</span><h2 className="display">Les bons outils,<br/>les bonnes pièces.</h2></div><p>Une sélection de références utiles et bien choisies. Dans cette maquette, ajoutez des articles au panier pour tester le parcours.</p></div><div className="category-row" aria-label="Filtrer les produits">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={`category-chip ${category===c?'active':''}`} data-testid={`filter-${c.toLowerCase().replaceAll(' ','-')}`}>{c}</button>)}</div><div className="product-grid">{filtered.map(({item,index})=><article className="product-card" key={index} data-testid={`card-product-${index}`}><div className={`product-art product-art-${d.slug}`}><Icon/><span className="tag">ATELIER · SÉLECTION</span><span className="product-number mono">0{index+1}</span></div><div className="product-info"><span className="product-category tag">{item[3]}</span><h3>{item[0]}</h3><p>{item[1]}</p><div className="product-buy"><b>{item[2]}</b><button className="add-button" aria-label={`Ajouter ${item[0]} au panier`} onClick={()=>add(index)} data-testid={`button-add-product-${index}`}><Plus size={15}/> Ajouter</button></div></div></article>)}</div><div className="shop-under-note"><span className="mono">PRIX ET PRODUITS INDICATIFS POUR LA DÉMONSTRATION</span><a href="#faq-demo">Voir les questions fréquentes <ArrowDownRight size={14}/></a></div></section>
    <section className="project-band" id="projets"><div className="project-text"><span className="tag">La preuve par le geste</span><h2 className="display">Du premier trait<br/>au dernier détail.</h2><p>Une sélection de projets met en valeur les matières, les choix techniques et le soin apporté à chaque intervention.</p><a href="#contact-demo" className="trade-btn">Décrire votre projet <ArrowRight size={15}/></a></div><div className="project-image"><img src={d.image} alt={`Projet de démonstration pour ${d.trade.toLowerCase()}`} width={1001} height={1024} loading="lazy" decoding="async" /><div className="project-caption"><span className="mono">CHANTIER EN COURS</span><b>Le soin du détail, jusque dans les finitions.</b></div></div></section>
    <section className="faq-section" id="faq-demo"><div><span className="tag">Questions fréquentes</span><h2 className="display">On vous explique.</h2><p>Des réponses franches pour démarrer du bon pied.</p></div><div className="faq-list">{[`Comment se passe un premier échange ?`,`Le devis est-il gratuit ?`,`Les produits affichés sont-ils disponibles ?`].map((q,i)=><div className="faq-item" key={q}><button onClick={()=>setFaq(faq===i?null:i)} aria-expanded={faq===i}><span>{q}</span>{faq===i?<Minus size={16}/>:<Plus size={16}/>}</button>{faq===i&&<p className="fade-in">{i===0?'On fait le point sur votre besoin, les contraintes du lieu et le résultat attendu avant de proposer une solution.':i===1?'Chaque projet est différent. Cette démonstration ne propose pas de devis réel ; un vrai site permettrait de cadrer les demandes directement.':'Non. Les références et tarifs sont fictifs et servent uniquement à montrer une boutique en ligne possible.'}</p>}</div>)}</div></section>
    <section className="trade-contact" id="contact-demo"><div className="contact-icon"><Icon/></div><div><span className="tag">Un projet en tête ?</span><h2 className="display">On en parle simplement.</h2><p>Décrivez votre besoin et nous reviendrons vers vous avec les bonnes questions.</p><small>Coordonnées fictives omises dans cette démonstration.</small></div><button className="trade-btn" onClick={()=>window.alert('Démonstration uniquement : aucun message n’est envoyé.')} data-testid="button-demo-contact">Demander un échange <ArrowUpRight size={15}/></button></section>
    <footer className="shop-footer"><Link href="/" className="back-atlas"><Mark inverse/><span>Un site imaginé par Atlas Forge</span></Link><div className="footer-demo-nav"><span className="mono">EXPLORER LES AUTRES MÉTIERS</span>{demos.filter(other=>other.slug!==d.slug).slice(0,3).map(other=><Link href={`/demo/${other.slug}`} key={other.slug}>{other.trade} <ArrowUpRight size={12}/></Link>)}<Link href="/" className="all-demos-link">Tous les exemples <ArrowRight size={13}/></Link><nav className="footer-legal" aria-label="Informations légales"><Link href="/mentions-legales">Mentions légales</Link><Link href="/politique-confidentialite">Confidentialité</Link><Link href="/politique-cookies">Cookies</Link><Link href="/accessibilite">Accessibilité</Link></nav></div><span className="mono footer-copyright">MAQUETTE INTERACTIVE · COMMANDE SANS EFFET RÉEL</span></footer>
    {cartOpen&&<div className="drawer-backdrop" role="presentation" onClick={closeCart}><aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Votre panier" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><span className="tag">Votre sélection</span><h2 className="display">{checkout?'Aperçu de commande':'Le panier'}</h2></div><button onClick={closeCart} className="icon-button" aria-label="Fermer le panier"><X/></button></div>{checkout?<div className="checkout-state fade-in"><div className="checkout-check"><Check/></div><h3 className="display">Vous êtes arrivé·e au bout du parcours.</h3><p>Cette commande est une simulation. Aucun paiement ni envoi n’est possible depuis cette démonstration.</p><div className="checkout-summary"><span>{totalCount} article{totalCount===1?'':'s'}</span><b>{fmt(total)}</b></div><button className="trade-btn full" onClick={()=>{setCheckout(false);setCartOpen(false)}}>Revenir au site <ArrowRight size={15}/></button></div>:<>{totalCount===0?<div className="cart-empty"><ShoppingBag size={28}/><h3>Votre panier est encore vide.</h3><p>Parcourez la sélection de l’atelier et ajoutez ce qui vous intéresse.</p><button className="trade-btn" onClick={()=>setCartOpen(false)}>Découvrir la sélection <ArrowDownRight size={15}/></button></div>:<><div className="cart-items">{d.items.map((item,i)=>cart[i]?<div className="cart-item" key={i}><span className="cart-item-icon"><Icon size={20}/></span><div className="cart-item-copy"><b>{item[0]}</b><small>{item[2]}</small><div className="quantity-control"><button onClick={()=>remove(i)} aria-label={`Retirer un ${item[0]}`}><Minus size={13}/></button><span>{cart[i]}</span><button onClick={()=>add(i)} aria-label={`Ajouter un ${item[0]}`}><Plus size={13}/></button></div></div><b className="cart-line-total">{fmt(parseFloat(item[2].replace(' €','').replace('.','').replace(',','.'))*(cart[i]||0))}</b></div>:null)}</div><div className="cart-total"><span>Sous-total indicatif</span><b>{fmt(total)}</b></div><div className="cart-notice"><CircleHelp size={15}/><span>Cette maquette ne prend pas de commande réelle.</span></div><button className="trade-btn full" onClick={()=>setCheckout(true)} data-testid="button-checkout-preview">Continuer vers l’aperçu <ArrowRight size={15}/></button><button className="clear-cart" onClick={()=>setCart({})}>Vider le panier</button></>}</>}</aside></div>}
  </main>;
}
function RoutedErrorBoundary({children}:{children:ReactNode}) { const [location]=useLocation(); return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary> }
function LegalMentions() {
  usePageMetadata('Mentions légales | Atlas Forge', 'Mentions légales, éditeur, hébergeur et avertissement sur les démonstrations Atlas Forge.', { path: '/mentions-legales', robots: 'noindex, follow' });
  return <MentionsLegales />;
}
function LegalPrivacy() {
  usePageMetadata('Politique de confidentialité | Atlas Forge', 'Politique de confidentialité et protection des données personnelles (RGPD) d’Atlas Forge.', { path: '/politique-confidentialite', robots: 'noindex, follow' });
  return <PolitiqueConfidentialite />;
}
function LegalCookies() {
  usePageMetadata('Politique relative aux cookies | Atlas Forge', 'Politique de gestion des cookies et traceurs sur Atlas Forge.', { path: '/politique-cookies', robots: 'noindex, follow' });
  return <PolitiqueCookies />;
}
function LegalA11y() {
  usePageMetadata('Déclaration d’accessibilité | Atlas Forge', 'Engagement et déclaration d’accessibilité numérique d’Atlas Forge.', { path: '/accessibilite', robots: 'noindex, follow' });
  return <Accessibilite />;
}
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [location]);
  return null;
}
function Router() { return <RoutedErrorBoundary><ScrollToTop/><Switch><Route path="/" component={Portfolio}/>{demos.map(d=><Route key={d.slug} path={`/demo/${d.slug}`}><DemoSite d={d}/></Route>)}<Route path="/mentions-legales" component={LegalMentions}/><Route path="/politique-confidentialite" component={LegalPrivacy}/><Route path="/politique-cookies" component={LegalCookies}/><Route path="/accessibilite" component={LegalA11y}/><Route component={NotFound}/></Switch></RoutedErrorBoundary> }
function App() { return <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/,'')}><Router/></WouterRouter> }
export default App;
