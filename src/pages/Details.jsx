import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import AstroTitle from '../components/AstroTitle';
import CosmoButton from '../components/CosmoButton';
import dadosAstros from '../data/data.json';

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();

  // 1. Encontra o índice (posição) do astro atual no array do JSON
  const indiceAtual = dadosAstros.findIndex((item) => item.id === id);
  const astro = dadosAstros[indiceAtual];

  // 2. Lógica das Setas de Navegação Direta (Circular)
  // Se o astro existir no JSON, calcula os IDs do anterior e do próximo
  let idAnterior = null;
  let idProximo = null;

  if (indiceAtual !== -1) {
    // Se for o primeiro item, o anterior é o último do JSON
    const indiceAnterior = indiceAtual === 0 ? dadosAstros.length - 1 : indiceAtual - 1;
    idAnterior = dadosAstros[indiceAnterior].id;

    // Se for o último item, o próximo é o primeiro do JSON
    const indiceProximo = indiceAtual === dadosAstros.length - 1 ? 0 : indiceAtual + 1;
    idProximo = dadosAstros[indiceProximo].id;
  }

  // Atualiza o título da aba e salva o último astro visualizado no sessionStorage
  useEffect(() => {
    if (astro) {
      document.title = `CosmoGuide | ${astro.nome}`;
      sessionStorage.setItem('ultimo-astro-visualizado', astro.id);
    }
    return () => {
      document.title = 'CosmoGuide';
    };
  }, [astro]);

  if (!astro) {
    return (
      <div className="not-found-container">
        <Header />
        <div className="not-found-box">
          <span className="not-found-icon" aria-hidden="true">⚠️</span>
          <h2>Erro 404 - Página Não Encontrada</h2>
          <p>🌌 O astro <strong>{id}</strong> não foi localizado em nossos mapeamentos estelares.</p>
          <CosmoButton onClick={() => navigate('/')}>
            ← Retornar à Home
          </CosmoButton>
        </div>
      </div>
    );
  }

  return (
    <div className="details-page-container">
      <Header />

      {/* Container principal com as Setas Laterais abraçando o conteúdo */}
      <div className="details-navigation-wrapper">
        
        {/* Seta Esquerda: Navega para o astro anterior */}
        <button 
          className="nav-arrow arrow-left" 
          onClick={() => navigate(`/astro/${idAnterior}`)}
          title="Astro Anterior"
        >
          <span aria-hidden="true">‹</span>
        </button>

        <main className="details-main-layout">
          {/* Container da Imagem da Superfície */}
          <div className="details-media-container">
            <img 
              src={`/assets/astros/${astro.id}-superficie.png`} 
              alt={`Visão da superfície do astro ${astro.nome}`} 
              className="astro-surface-image"
            />
          </div>

          {/* Container das Informações Detalhadas */}
          <div className="details-info-container">
            <div className="details-header-row">
              <AstroTitle astro={astro} />

              {/* Botão de Simulação: Disponível apenas se o astro não for a Terra */}
              {astro.id !== 'terra' && (
                <CosmoButton 
                  onClick={() => navigate('/simulador', { state: { astroId: astro.id } })}
                >
                  Simular Viagem
                </CosmoButton>
              )}
            </div>

            {/* Descrição do Astro */}
            <p className="astro-full-description">{astro.descricao}</p>

            {/* Tabela de Dados Físicos (Gravidade, Distância, Temperatura) */}
            <div className="astro-data-table">
              <h3>Características Físicas</h3>
              <div className="table-row">
                <span className="table-label">Gravidade:</span>
                <span className="table-value">{astro.gravidade}</span>
              </div>
              <div className="table-row">
                <span className="table-label">Distância do Sol:</span>
                <span className="table-value">{astro.distanciaSol || 'N/A'}</span>
              </div>
              <div className="table-row">
                <span className="table-label">Temperatura Média:</span>
                <span className="table-value">{astro.temperaturaMedia}</span>
              </div>
            </div>

            {/* Seção de Luas (Renderiza apenas se houver luas no JSON) */}
            {astro.luas && astro.luas.length > 0 && (
              <div className="astro-moons-section">
                <h3>Luas / Satélites Naturais</h3>
                <ul className="moons-list">
                  {astro.luas.map((lua) => (
                    <li key={lua} className="moon-item">🌙 {lua}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Card de Curiosidade Cósmica */}
            {astro.curiosidade && (
              <div className="astro-curiosity-box">
                <h4>💡 Curiosidade Cósmica</h4>
                <p>{astro.curiosidade}</p>
              </div>
            )}
          </div>
        </main>

        {/* Seta Direita: Navega para o próximo astro */}
        <button 
          className="nav-arrow arrow-right" 
          onClick={() => navigate(`/astro/${idProximo}`)}
          title="Próximo Astro"
        >
          <span aria-hidden="true">›</span>
        </button>
        
      </div>
    </div>
  );
}