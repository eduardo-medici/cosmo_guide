import React, { useState, useEffect, useRef } from 'react';
import AstroTitle from './AstroTitle';
import CosmoButton from './CosmoButton';

export default function AstroCard({ astro, aoSelecionar, aoSimular }) {
  const [opacidadeTexto, setOpacidadeTexto] = useState(0);
  const [offsetImagem, setOffsetImagem] = useState(0);
  const [clicavel, setClicavel] = useState(false);
  const [estaAtivo, setEstaAtivo] = useState(false);
  const trackRef = useRef(null);

  useEffect(() => {
    const gerenciarScrollytellingSequencial = () => {
      if (!trackRef.current) return;

      const retangulo = trackRef.current.getBoundingClientRect();
      const alturaDoTrilho = retangulo.height;
      
      // Pixels que rolaram para dentro do componente
      const progressoPixels = -retangulo.top;
      
      // Progresso em escala de 0.0 a 1.0
      const progressoTotal = Math.min(Math.max(progressoPixels / (alturaDoTrilho - window.innerHeight), 0), 1);

      let novaOpacidade = 0;
      let novoOffsetImagem = 0;

      // ==========================================================================
      // CALIBRAÇÃO MATEMÁTICA INTERLIGADA:
      // ==========================================================================

      if (progressoTotal <= 0.15) {
        // AÇÃO 1: Imagem sobe de baixo até o centro. Texto invisível.
        novaOpacidade = 0;
        // Suaviza a entrada fazendo o planeta surgir progressivamente da borda inferior
        novoOffsetImagem = (1 - (progressoTotal / 0.15)) * 110; 

      } else if (progressoTotal > 0.15 && progressoTotal <= 0.30) {
        // AÇÃO 2: Imagem trava no centro. Scroll controla o FADE-IN do texto.
        const progressoDoFadeIn = (progressoTotal - 0.15) / 0.15;
        novaOpacidade = progressoDoFadeIn;
        novoOffsetImagem = 0; 
        // Durante o FADE-IN, o botão pode ser clicável dependendo da opacidade.

      } else if (progressoTotal > 0.30 && progressoTotal <= 0.70) {
        novaOpacidade = 1;
        novoOffsetImagem = 0; 

      } else if (progressoTotal > 0.70 && progressoTotal <= 0.85) {
        // AÇÃO 3: Imagem continua fixa no centro. Scroll controla o FADE-OUT do texto.
        const progressoDoFadeOut = (progressoTotal - 0.70) / 0.15;
        novaOpacidade = 1 - progressoDoFadeOut;
        novoOffsetImagem = 0; 
        // Durante o FADE-OUT, o botão também pode ser clicável dependendo da opacidade.

      } else if (progressoTotal > 0.85) {
        novaOpacidade = 0;
        const progressoDaSubida = (progressoTotal - 0.85) / 0.15;
        novoOffsetImagem = -progressoDaSubida * 110; 
      }

      setOpacidadeTexto(novaOpacidade);
      setOffsetImagem(novoOffsetImagem);
      // Permite clique sempre que a opacidade do texto for maior que 0.2,
      const interagindo = progressoTotal > 0.15 && progressoTotal <= 0.85;
      setEstaAtivo(interagindo);
      setClicavel(interagindo && novaOpacidade > 0.2);
    };

    window.addEventListener('scroll', gerenciarScrollytellingSequencial);
    gerenciarScrollytellingSequencial();

    return () => window.removeEventListener('scroll', gerenciarScrollytellingSequencial);
  }, [astro, aoSelecionar, aoSimular]);

  return (
    <div 
      ref={trackRef} 
      className="astro-scrolly-track"
      style={{
        pointerEvents: estaAtivo ? 'auto' : 'none'
      }}
    >
      <div 
        className="astro-card-sticky-box"
        style={{
          zIndex: estaAtivo ? 10 : 1,
          pointerEvents: 'auto'
        }}
      >
        <div className="astro-card-row-layout">
          
          {/* COLUNA DA IMAGEM */}
          <div className="astro-card-image-container">
            <img 
              src={`/assets/astros/${astro.id}-corpo-inteiro.png`} 
              alt={`Fotografia de corpo inteiro do astro ${astro.nome}`}
              className="astro-image-scrolly"
              style={{
                transform: `translateY(${offsetImagem}vh)`,
                transition: 'transform 0.05s ease-out'
              }}
            />
          </div>

          {/* COLUNA DO TEXTO ORIGINAL */}
          <div 
            className="astro-card-content-fixed" 
            style={{ 
              opacity: opacidadeTexto,
              pointerEvents: clicavel ? 'auto' : 'none',
              transition: 'opacity 0.15s ease-out'
            }}
          >
            <AstroTitle astro={astro} />
            <p className="astro-short-desc">{astro.fraseCurta}</p>

            <div className="astro-card-footer">
              <CosmoButton onClick={() => aoSelecionar(astro)} disabled={!clicavel}>
                Ver Detalhes
              </CosmoButton>
              
              {astro.id !== 'terra' && (
                <CosmoButton onClick={() => aoSimular(astro)} disabled={!clicavel}>
                  Simular Viagem
                </CosmoButton>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}