import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import CosmoButton from '../components/CosmoButton';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found-container">
      <Header />
      <div className="not-found-box">
        <span className="not-found-icon" aria-hidden="true">⚠️</span>
        <h2>Erro 404 - Página Não Encontrada</h2>
        <p>A rota que você tentou acessar não foi localizada em nossos mapeamentos estelares.</p>
        
        <CosmoButton onClick={() => navigate('/')}>
          ← Retornar à Home
        </CosmoButton>
      </div>
    </div>
  );
}