import React from 'react';

export default function AstroTitle({ astro }) {
  const obterClasse = (categoriaAstro) => {
    switch (categoriaAstro) {
      case 'Sistema Solar': return 'badge-solarsystem';
      case 'Astro Extrassolar': return 'badge-extrasolar';
      case 'Ficção': return 'badge-fiction';
      default: return 'badge-default';
    }
  };

  return (
    <div className="astro-title-block">
      {/* Linha dos metadados: Badge injetada diretamente + Franquia */}
      <div className="astro-metadata-line">
        <span className={`astro-badge ${obterClasse(astro.categoria)}`}>
          {astro.categoria}
        </span>
        
        {astro.franquia && (
          <span className="astro-franchise-text">· {astro.franquia}</span>
        )}
      </div>

      {/* Identidade do Astro */}
      <h2 className="astro-display-name">{astro.nome}</h2>
      <p className="astro-display-type">{astro.tipo}</p>
    </div>
  );
}