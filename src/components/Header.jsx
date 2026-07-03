import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import dadosAstros from '../data/data.json';

export default function Header({ irParaAstroScroll }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Estados para os menus mobile e tablet
  const [menuEsquerdo, setMenuEsquerdo] = useState(false);
  const [menuDireito, setMenuDireito] = useState(false);

  // FUNÇÃO INTELIGENTE DE REDIRECIONAMENTO
  const navegarParaEnciclopedia = () => {
    setMenuEsquerdo(false);
    const ultimoAstro = sessionStorage.getItem('ultimo-astro-visualizado');
    
    if (ultimoAstro) {
      navigate(`/astro/${ultimoAstro}`);
    } else {
      navigate('/astro/sol'); // Fallback se for o primeiro acesso do usuário
    }
  };

  return (
    <header className="main-header">
      <div className="header-container">

        {/* MENU ESQUERDO (Apenas Mobile/Tablet) */}
        <button 
          className={`mobile-menu-trigger left-trigger ${menuEsquerdo ? 'active' : ''}`}
          onClick={() => { setMenuEsquerdo(!menuEsquerdo); setMenuDireito(false); }}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* LOGO CENTRAL */}
        <div className="logo" onClick={() => { navigate('/'); setMenuEsquerdo(false); setMenuDireito(false); }} style={{ cursor: 'pointer' }}>
          <span className="logo-icon">🌌</span>
          <h1>CosmoGuide</h1>
        </div>
        
        {/* NAVEGAÇÃO DESKTOP / MENU ESQUERDO MOBILE */}
        <nav className={`nav-menu ${menuEsquerdo ? 'mobile-open' : ''}`}>
          <button 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            onClick={() => { navigate('/'); setMenuEsquerdo(false); }}
          >
            Explorar Astros
          </button>

          <button 
            className={`nav-link ${location.pathname.startsWith('/astro') ? 'active' : ''}`}
            onClick={navegarParaEnciclopedia}
          >
            Enciclopédia Cósmica
          </button>
          
          <button 
            className={`nav-link ${location.pathname === '/simulador' ? 'active' : ''}`}
            onClick={() => { navigate('/simulador'); setMenuEsquerdo(false); }}
          >
            Simulador de Viagem
          </button>
        </nav>

        {/* GATILHO MENU DIREITO TELEMETRIA (Apenas Mobile/Tablet e na Home) */}
        {location.pathname === '/' && (
          <button 
            className={`mobile-menu-trigger right-trigger ${menuDireito ? 'active' : ''}`}
            onClick={() => { setMenuDireito(!menuDireito); setMenuEsquerdo(false); }}
            aria-label="Atalhos dos Astros"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
        )}

        {/* MENU DIREITO MOBILE (Substituto da Telemetria Lateral) */}
        <nav className={`mobile-telemetry-drawer ${menuDireito ? 'mobile-open' : ''}`}>
          <span className="drawer-title">Atalhos dos Astros:</span>
          {dadosAstros.map((astro, index) => (
            <button
              key={`shortcut-${astro.id}`}
              className="drawer-shortcut-btn"
              onClick={() => {
                setMenuDireito(false);
                if (irParaAstroScroll) irParaAstroScroll(index);
              }}
            >
              {astro.nome}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}