import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';

const customStyles = {
  root: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    WebkitFontSmoothing: 'antialiased',
    MozOsxFontSmoothing: 'grayscale',
  },
  layoutGrid: {
    display: 'flex',
    height: '100vh',
    width: '100vw',
  },
  panelLeft: {
    width: '45%',
    height: '100%',
    padding: '4vw',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    borderRight: '1px solid #0A0A0A',
    backgroundColor: '#FFFFFF',
    position: 'relative',
    zIndex: 10,
  },
  brandNav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  logo: {
    fontSize: '1.25rem',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    textTransform: 'uppercase',
    color: '#0A0A0A',
  },
  navLinks: {
    display: 'flex',
    gap: '2rem',
    fontSize: '0.85rem',
    fontWeight: 500,
  },
  navLink: {
    textDecoration: 'none',
    color: '#0A0A0A',
  },
  heroContent: {
    marginBottom: '10vh',
  },
  heroTitle: {
    fontSize: 'clamp(3rem, 6vw, 6rem)',
    lineHeight: 0.95,
    fontWeight: 700,
    letterSpacing: '-0.04em',
    marginBottom: '2rem',
    textTransform: 'capitalize',
    color: '#0A0A0A',
  },
  heroDesc: {
    fontSize: '1.1rem',
    lineHeight: 1.4,
    fontWeight: 400,
    maxWidth: '80%',
    color: '#0A0A0A',
  },
  systemMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    borderTop: '1px solid #0A0A0A',
    paddingTop: '1rem',
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: '#0A0A0A',
  },
  panelRight: {
    width: '55%',
    height: '100%',
    overflowY: 'auto',
    msOverflowStyle: 'none',
    scrollbarWidth: 'none',
  },
  planBlock: {
    minHeight: '50vh',
    padding: '3.5vw',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  blockHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1rem',
  },
  planTitle: {
    fontSize: 'clamp(2.5rem, 4vw, 4rem)',
    fontWeight: 700,
    lineHeight: 1,
    letterSpacing: '-0.03em',
    maxWidth: '80%',
    color: '#0A0A0A',
  },
  planDesc: {
    fontSize: '1rem',
    fontWeight: 500,
    lineHeight: 1.3,
    maxWidth: '60%',
    marginBottom: 'auto',
    color: '#0A0A0A',
  },
  blockMeta: {
    marginTop: '4rem',
    borderTop: '1px solid #0A0A0A',
    paddingTop: '1rem',
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.75rem',
    fontWeight: 400,
    textTransform: 'uppercase',
    letterSpacing: '0.02em',
    color: '#0A0A0A',
  },
  metaGroup: {
    display: 'flex',
    gap: '2rem',
  },
};

const ArrowIcon = ({ hovered }) => (
  <svg
    style={{
      width: '32px',
      height: '32px',
      transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      transform: hovered ? 'translateX(8px)' : 'translateX(0)',
      flexShrink: 0,
    }}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
  >
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const PlanBlock = ({ bgColor, title, description, meta }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      style={{
        ...customStyles.planBlock,
        backgroundColor: bgColor,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <header style={customStyles.blockHeader}>
        <h2
          style={customStyles.planTitle}
          dangerouslySetInnerHTML={{ __html: title }}
        />
        <ArrowIcon hovered={hovered} />
      </header>
      <div
        style={customStyles.planDesc}
        dangerouslySetInnerHTML={{ __html: description }}
      />
      <footer style={customStyles.blockMeta}>
        <div style={customStyles.metaGroup}>
          <span>{meta.left}</span>
        </div>
        <div style={customStyles.metaGroup}>
          <span>{meta.right1}</span>
          <span>{meta.right2}</span>
        </div>
      </footer>
    </article>
  );
};

const App = () => {
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap');
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body { overflow: hidden; background-color: #FFFFFF; color: #0A0A0A; }
      .panel-right-hide-scrollbar::-webkit-scrollbar { display: none; }
      @media (max-width: 900px) {
        body { overflow: visible; }
        .layout-grid-responsive { flex-direction: column !important; height: auto !important; overflow: visible; }
        .panel-left-responsive { width: 100% !important; height: auto !important; min-height: 80vh; border-right: none !important; border-bottom: 1px solid #0A0A0A; }
        .panel-right-responsive { width: 100% !important; height: auto !important; overflow: visible !important; }
        .plan-block-responsive { min-height: auto !important; padding: 15vw 8vw !important; }
        .block-meta-responsive { margin-top: 6rem; flex-direction: column; gap: 0.5rem; }
        .meta-group-responsive { justify-content: space-between; width: 100%; }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const plans = [
    {
      bgColor: '#EAE3DB',
      title: 'Garantie<br>Essentielle',
      description: 'Couverture de base optimisée.<br>Hospitalisation et soins courants.',
      meta: {
        left: 'Franchise Modulable',
        right1: 'Dispo: Immédiate',
        right2: 'Cat-01',
      },
    },
    {
      bgColor: '#D8D8D8',
      title: 'Protection<br>Équilibre',
      description: 'Renforts spécialisés.<br>Optique, dentaire et médecines douces.',
      meta: {
        left: 'Tiers Payant Intégral',
        right1: 'Dispo: Immédiate',
        right2: 'Cat-02',
      },
    },
    {
      bgColor: '#DD6943',
      title: 'Couverture<br>Intégrale',
      description: "Plafonds maximaux sans compromis.<br>Chambre particulière et dépassements d'honoraires.",
      meta: {
        left: '0 Délai de Carence',
        right1: 'Sur Dossier',
        right2: 'Cat-03',
      },
    },
  ];

  return (
    <Router basename="/">
      <div style={{ ...customStyles.root, backgroundColor: '#FFFFFF' }}>
        <main
          className="layout-grid-responsive"
          style={customStyles.layoutGrid}
        >
          <aside
            className="panel-left-responsive"
            style={customStyles.panelLeft}
          >
            <header style={customStyles.brandNav}>
              <div style={customStyles.logo}>Vitae.</div>
              <nav style={customStyles.navLinks}>
                <a href="#" style={customStyles.navLink}>Services</a>
                <a href="#" style={customStyles.navLink}>Espace Client</a>
              </nav>
            </header>

            <div style={customStyles.heroContent}>
              <h1 style={customStyles.heroTitle}>
                Couverture<br />
                Médicale<br />
                Absolue
              </h1>
              <p style={customStyles.heroDesc}>
                L'assurance santé dépouillée du superflu. Des garanties claires, une structure lisible, une protection conçue pour la vie contemporaine.
              </p>
            </div>

            <footer style={customStyles.systemMeta}>
              <span>Réseau National — CH/FR</span>
              <span>Sys. Rev 2.04</span>
            </footer>
          </aside>

          <div
            className="panel-right-hide-scrollbar panel-right-responsive"
            style={customStyles.panelRight}
          >
            {plans.map((plan, index) => (
              <PlanBlock
                key={index}
                bgColor={plan.bgColor}
                title={plan.title}
                description={plan.description}
                meta={plan.meta}
              />
            ))}
          </div>
        </main>
      </div>
    </Router>
  );
};

export default App;