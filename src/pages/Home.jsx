import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from "framer-motion";
import Header from '../components/Header';
import AstroCard from '../components/AstroCard';
import dadosAstros from '../data/data.json';

const HOME_SCROLL_KEY = 'home-scroll-position';

export default function Home() {
  const navigate = useNavigate();
  const [indiceAtivo, setIndiceAtivo] = useState(0);
  const [showScrollHint, setShowScrollHint] = useState(true);

  useEffect(() => {
    const storedScroll = sessionStorage.getItem(HOME_SCROLL_KEY);
    if (storedScroll) {
      const position = parseInt(storedScroll, 10);
      if (!Number.isNaN(position)) {
        window.scrollTo({ top: position, behavior: 'auto' });
      }
    }

    const monitorarPlanetaAtual = () => {
      const trilhos = Array.from(document.querySelectorAll('.astro-scrolly-track'));
      const centroViewport = window.innerHeight / 2;
      let novoIndice = 0;
      let menorDistancia = Number.POSITIVE_INFINITY;

      trilhos.forEach((trilho, index) => {
        const retangulo = trilho.getBoundingClientRect();
        const centroTrilho = retangulo.top + retangulo.height / 2;
        const distancia = Math.abs(centroTrilho - centroViewport);

        if (distancia < menorDistancia) {
          menorDistancia = distancia;
          novoIndice = index;
        }
      });

      setIndiceAtivo(novoIndice);
    };

    const gerenciarScroll = () => {
      sessionStorage.setItem(HOME_SCROLL_KEY, Math.max(0, window.scrollY).toString());
      monitorarPlanetaAtual();
      if (window.scrollY > 20) {
        setShowScrollHint(false);
      } else {
        setShowScrollHint(true);
      }
    };

    monitorarPlanetaAtual();
    window.addEventListener('scroll', gerenciarScroll);

    return () => window.removeEventListener('scroll', gerenciarScroll);
  }, []);

  const irParaAstro = (index) => {
    const trilhos = document.querySelectorAll('.astro-scrolly-track');
    const trilhoAlvo = trilhos[index];

    if (trilhoAlvo) {
      const posicaoTopoTrilho = trilhoAlvo.getBoundingClientRect().top + window.scrollY;
      const alturaTrilho = trilhoAlvo.offsetHeight;
      const deslocamentoLeitura = posicaoTopoTrilho + (alturaTrilho - window.innerHeight) * 0.5;

      window.scrollTo({
        top: deslocamentoLeitura,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="home-page-container">
      <Header irParaAstroScroll={irParaAstro} />

      {/* Barra de Telemetria Lateral */}
      <nav className="scrollytelling-telemetry-bar">
        <div className="telemetry-line-track">
          <div 
            className="telemetry-line-progress" 
            style={{ height: `${(indiceAtivo / (dadosAstros.length - 1)) * 100}%` }}
          />
        </div>
        {dadosAstros.map((astro, index) => (
          <div 
            key={`dot-${astro.id}`} 
            className={`telemetry-dot ${index === indiceAtivo ? 'active' : ''}`}
            title={astro.nome}
            onClick={() => irParaAstro(index)}
            style={{ cursor: 'pointer' }}
          >
            <span className="dot-label">{astro.nome}</span>
          </div>
        ))}
      </nav>

      {/* Container Principal de Conteúdo */}
      <main className="scrollytelling-container">
        {dadosAstros.map((astro) => (
          <div key={astro.id}>
            <AstroCard 
              astro={astro} 
              aoSelecionar={(astroClicado) => navigate(`/astro/${astroClicado.id}`)} 
              aoSimular={(astroClicado) => navigate('/simulador', { state: { astroId: astroClicado.id } })}
            />
          </div>
        ))}
      </main>

      {/* Indicador de Scroll Dinâmico*/}
      <AnimatePresence>
        {showScrollHint && (
          <motion.div 
            className="scroll-hint-container"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.4 }}
          >
            <p>Role para começar</p>
            
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ 
                repeat: Infinity, 
                duration: 1.5, 
                ease: "easeInOut" 
              }}
              className="scroll-arrow"
            >
              ↓
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}