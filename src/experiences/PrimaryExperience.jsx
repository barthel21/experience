import React, { useState, useEffect, useRef } from 'react';

const customStyles = {
  root: {
    '--white': '#ffffff',
    '--black': '#0a0a0c',
    '--text-dark': '#1a1a1a',
    '--text-light': '#f4f4f5',
    '--text-muted': '#888890',
    '--border-color': 'rgba(255, 255, 255, 0.08)',
    '--panel-bg': '#111114',
    '--accent': '#00FF9D',
  },
  body: {
    backgroundColor: '#0a0a0c',
    color: '#1a1a1a',
    fontFamily: "'Inter', -apple-system, sans-serif",
    overflowX: 'hidden',
    WebkitFontSmoothing: 'antialiased',
    MozOsxFontSmoothing: 'grayscale',
  },
};

const PrimaryExperience = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [dashboardVisible, setDashboardVisible] = useState(false);
  const [sequenceOpacity, setSequenceOpacity] = useState(1);
  const [activeNavItem, setActiveNavItem] = useState('Hospitalisation');
  const sequenceContainerRef = useRef(null);
  const portalCircleRef = useRef(null);
  const portalTextRef = useRef(null);
  const dashboardRef = useRef(null);

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body { overflow-x: hidden; }
      .nav-list li.active::before {
        content: '›';
        position: absolute;
        left: -15px;
        color: #00FF9D;
      }
      .nav-list li { position: relative; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const sequenceContainer = sequenceContainerRef.current;
      if (!sequenceContainer) return;
      const sequenceHeight = sequenceContainer.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, scrollY / sequenceHeight));
      setScrollProgress(progress);

      if (progress >= 0.9) {
        setDashboardVisible(true);
        setSequenceOpacity(1 - (progress - 0.9) * 10);
      } else {
        setDashboardVisible(false);
        setSequenceOpacity(1);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const translateY = -1 * (scrollProgress * 100);
  const scale = 1 + scrollProgress * 15;
  const portalCircleTransform = `translateY(${100 + translateY}%) scale(${scale})`;

  let portalTextOpacity = 0;
  if (scrollProgress > 0.05 && scrollProgress < 0.6) {
    portalTextOpacity = scrollProgress * 2;
  }

  const navModules = [
    { label: 'Hospitalisation', code: '[01]' },
    { label: 'Soins Courants', code: '[02]' },
    { label: 'Optique & Dentaire', code: '[03]' },
    { label: 'Médecines Douces', code: '[04]' },
  ];

  const navParams = [
    { label: 'Réseau Tiers Payant' },
    { label: 'Téléconsultation 24/7' },
    { label: 'Assistance Juridique' },
  ];

  const standardRows = [
    { label: 'Chambre Particulière', value: 'Non Couvert' },
    { label: 'Consultations Spécialistes', value: "Jusqu'à 60€/séance" },
    { label: 'Plafond Dentaire Annuel', value: '800 €' },
    { label: 'Délai de Carence', value: '3 Mois' },
  ];

  const premiumRows = [
    { label: 'Chambre Particulière', value: 'Illimité + Lit Accompagnant', accent: false },
    { label: 'Consultations Spécialistes', value: 'Dépassements Honoraires Compris', accent: false },
    { label: 'Plafond Dentaire Annuel', value: '2 500 €', accent: false },
    { label: 'Délai de Carence', value: 'Immédiat', accent: true },
  ];

  return (
    <div style={customStyles.body}>
      {/* Sequence Container */}
      <div
        ref={sequenceContainerRef}
        id="sequence-container"
        style={{
          height: '250vh',
          position: 'relative',
          zIndex: 10,
          opacity: sequenceOpacity,
        }}
      >
        <div
          className="sticky-viewport"
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            width: '100vw',
            overflow: 'hidden',
            backgroundColor: '#ffffff',
          }}
        >
          {/* System Pill */}
          <div
            style={{
              position: 'absolute',
              top: 24,
              left: 24,
              background: '#222',
              color: '#ffffff',
              fontFamily: "'Inter', sans-serif",
              fontSize: 11,
              fontWeight: 600,
              padding: '6px 14px',
              borderRadius: 20,
              letterSpacing: '0.02em',
              zIndex: 100,
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#000')}
            onMouseLeave={e => (e.currentTarget.style.background = '#222')}
          >
            Show UI
          </div>

          {/* Hero Content */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              width: '100%',
              zIndex: 10,
            }}
          >
            <h1
              style={{
                fontSize: 'clamp(3rem, 6vw, 6rem)',
                fontWeight: 700,
                letterSpacing: '-0.04em',
                color: '#1a1a1a',
                marginBottom: '2rem',
                lineHeight: 1,
              }}
            >
              Respirez.
            </h1>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                fontSize: 'clamp(1.2rem, 2vw, 1.8rem)',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                color: '#1a1a1a',
              }}
            >
              <svg viewBox="0 0 24 24" style={{ width: 24, height: 24, stroke: 'currentColor', strokeWidth: 2.5, fill: 'none' }}>
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
              <span>Scroll Down</span>
              <svg viewBox="0 0 24 24" style={{ width: 24, height: 24, stroke: 'currentColor', strokeWidth: 2.5, fill: 'none' }}>
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </div>
          </div>

          {/* Portal Wrapper */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '100vw',
              height: '100vh',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              zIndex: 20,
              pointerEvents: 'none',
            }}
          >
            <div
              ref={portalCircleRef}
              style={{
                width: '150vw',
                height: '150vw',
                backgroundColor: '#0a0a0c',
                borderRadius: '50%',
                transformOrigin: 'top center',
                transform: portalCircleTransform,
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              {/* Curved Text Container */}
              <div
                ref={portalTextRef}
                style={{
                  position: 'absolute',
                  top: -20,
                  width: '100vw',
                  height: 200,
                  display: 'flex',
                  justifyContent: 'center',
                  opacity: portalTextOpacity,
                  transition: 'opacity 0.3s ease',
                }}
              >
                <svg viewBox="0 0 600 200" style={{ width: 600, height: 200, overflow: 'visible' }}>
                  <path id="curve" d="M 0 200 Q 300 0 600 200" fill="transparent" />
                  <text
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 11,
                      letterSpacing: '0.2em',
                      fill: '#f4f4f5',
                      textTransform: 'uppercase',
                    }}
                  >
                    <textPath href="#curve" startOffset="50%" textAnchor="middle">
                      INITIALISATION DU SYSTÈME DE COUVERTURE GLOBALE
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Section */}
      <section
        ref={dashboardRef}
        id="dashboard"
        style={{
          position: 'relative',
          zIndex: 30,
          backgroundColor: '#0a0a0c',
          color: '#f4f4f5',
          minHeight: '100vh',
          padding: '8vw 4vw',
          opacity: dashboardVisible ? 1 : 0,
          pointerEvents: dashboardVisible ? 'auto' : 'none',
          transform: dashboardVisible ? 'translateY(0)' : 'translateY(50px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        {/* Header */}
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            paddingBottom: '2rem',
            marginBottom: '4rem',
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.75rem',
                color: '#888890',
                letterSpacing: '0.05em',
                marginBottom: '0.5rem',
                display: 'block',
              }}
            >
              SYS.REF // HLT-INS-2024
            </span>
            <h2
              style={{
                fontSize: '2.5rem',
                fontWeight: 500,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
              }}
            >
              Architecture des Garanties
            </h2>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.75rem',
                color: '#888890',
                letterSpacing: '0.05em',
                marginBottom: '0.5rem',
                display: 'block',
              }}
            >
              CONNEXION SÉCURISÉE
            </span>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.85rem',
                color: '#00FF9D',
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  backgroundColor: '#00FF9D',
                  borderRadius: '50%',
                  boxShadow: '0 0 10px #00FF9D',
                  display: 'inline-block',
                }}
              />
              RÉSEAU ACTIF
            </div>
          </div>
        </header>

        {/* Grid Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '250px 1fr 1fr',
            gap: '2rem',
          }}
        >
          {/* Side Nav */}
          <aside
            style={{
              borderRight: '1px solid rgba(255, 255, 255, 0.08)',
              paddingRight: '2rem',
            }}
          >
            {/* Modules Group */}
            <div style={{ marginBottom: '3rem' }}>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.65rem',
                  color: '#888890',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '1rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                  paddingBottom: '0.5rem',
                  display: 'block',
                }}
              >
                Modules de Soins
              </span>
              <ul style={{ listStyle: 'none' }}>
                {navModules.map(item => (
                  <li
                    key={item.label}
                    onClick={() => setActiveNavItem(item.label)}
                    style={{
                      fontSize: '0.95rem',
                      color: activeNavItem === item.label ? '#f4f4f5' : '#888890',
                      marginBottom: '0.75rem',
                      cursor: 'pointer',
                      transition: 'color 0.2s',
                      display: 'flex',
                      justifyContent: 'space-between',
                      position: 'relative',
                    }}
                  >
                    {activeNavItem === item.label && (
                      <span
                        style={{
                          position: 'absolute',
                          left: -15,
                          color: '#00FF9D',
                        }}
                      >
                        ›
                      </span>
                    )}
                    {item.label} <span>{item.code}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Params Group */}
            <div style={{ marginBottom: '3rem' }}>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.65rem',
                  color: '#888890',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '1rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                  paddingBottom: '0.5rem',
                  display: 'block',
                }}
              >
                Paramètres Système
              </span>
              <ul style={{ listStyle: 'none' }}>
                {navParams.map(item => (
                  <li
                    key={item.label}
                    style={{
                      fontSize: '0.95rem',
                      color: '#888890',
                      marginBottom: '0.75rem',
                      cursor: 'pointer',
                      transition: 'color 0.2s',
                      display: 'flex',
                      justifyContent: 'space-between',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#f4f4f5')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#888890')}
                  >
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Standard Plan Card */}
          <PlanCard
            code="MODÈLE: BASE-ÉQUILIBRE"
            name="Standard Vital"
            metric={
              <>
                150<span style={{ fontSize: '1.5rem' }}>%</span>
              </>
            }
            metricLabel="Base de Remboursement S.S."
            rows={standardRows}
            buttonLabel="Initialiser Contrat"
            featured={false}
          />

          {/* Featured Plan Card */}
          <PlanCard
            code="MODÈLE: OPTIMUM-INTÉGRAL"
            name="Couverture Absolue"
            metric="Frais Réels"
            metricLabel="Prise en charge hospitalisation"
            rows={premiumRows}
            buttonLabel="Valider le Protocole"
            featured={true}
          />
        </div>
      </section>
    </div>
  );
};

const PlanCard = ({ code, name, metric, metricLabel, rows, buttonLabel, featured }) => {
  const [hovered, setHovered] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);

  const cardStyle = {
    backgroundColor: featured ? '#16161a' : '#111114',
    border: featured ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(255,255,255,0.08)',
    borderTop: featured ? '2px solid #00FF9D' : '1px solid rgba(255,255,255,0.08)',
    borderColor: hovered && !featured ? 'rgba(255,255,255,0.2)' : undefined,
    padding: '2.5rem',
    display: 'flex',
    flexDirection: 'column',
    transition: 'border-color 0.3s',
  };

  const btnStyle = {
    background: btnHovered
      ? featured
        ? '#d0d0d0'
        : 'rgba(255,255,255,0.08)'
      : featured
      ? '#f4f4f5'
      : 'transparent',
    color: featured ? '#0a0a0c' : '#f4f4f5',
    border: featured ? '1px solid #f4f4f5' : '1px solid rgba(255,255,255,0.08)',
    padding: '1rem',
    width: '100%',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <header style={{ marginBottom: '2rem' }}>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.75rem',
            color: featured ? '#00FF9D' : '#888890',
            letterSpacing: '0.05em',
            marginBottom: '0.5rem',
            display: 'block',
          }}
        >
          {code}
        </span>
        <h3
          style={{
            fontSize: '1.5rem',
            fontWeight: 500,
            marginBottom: '0.5rem',
            color: '#f4f4f5',
          }}
        >
          {name}
        </h3>
      </header>

      <div
        style={{
          fontSize: '3.5rem',
          fontWeight: 500,
          letterSpacing: '-0.04em',
          marginBottom: '1rem',
          lineHeight: 1,
          color: '#f4f4f5',
        }}
      >
        {metric}
      </div>
      <span
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.75rem',
          color: '#888890',
          textTransform: 'uppercase',
        }}
      >
        {metricLabel}
      </span>

      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          marginTop: 'auto',
          marginBottom: '2rem',
          paddingTop: '1.5rem',
        }}
      >
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              style={{
                borderBottom: i < rows.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
              }}
            >
              <td
                style={{
                  padding: '1rem 0',
                  fontSize: '0.9rem',
                  color: '#888890',
                  width: '60%',
                }}
              >
                {row.label}
              </td>
              <td
                style={{
                  padding: '1rem 0',
                  fontSize: '0.85rem',
                  textAlign: 'right',
                  fontFamily: "'JetBrains Mono', monospace",
                  color: row.accent ? '#00FF9D' : '#f4f4f5',
                }}
              >
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        style={btnStyle}
        onMouseEnter={() => setBtnHovered(true)}
        onMouseLeave={() => setBtnHovered(false)}
      >
        {buttonLabel} <span>→</span>
      </button>
    </div>
  );
};

export default PrimaryExperience;
