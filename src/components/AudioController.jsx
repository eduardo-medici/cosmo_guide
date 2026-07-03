import React, { useState, useEffect, useRef } from 'react';

export default function AudioController() {
  const [mutado, setMutado] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    // Tenta iniciar o áudio em background. Se o navegador bloquear, ele respeita o estado mutado inicial.
    if (audioRef.current) {
      audioRef.current.volume = 0.4; // Volume confortável em 40%
      if (!mutado) {
        audioRef.current.play().catch(() => {
          setMutado(true);
        });
      }
    }
  }, [mutado]);

  const alternarAudio = () => {
    if (audioRef.current) {
      if (mutado) {
        audioRef.current.play().catch(err => console.log("Interação necessária:", err));
        audioRef.current.muted = false;
      } else {
        audioRef.current.muted = true;
      }
      setMutado(!mutado);
    }
  };

  return (
    <div className="audio-controller-wrapper">
      {/* Elemento de Áudio Oculto - Altere para o caminho da sua música */}
      <audio 
        ref={audioRef} 
        src="/assets/trilha-espacial.mp3" 
        loop 
        muted={mutado}
      />

      <button 
        className={`audio-cosmo-btn ${mutado ? 'is-muted' : 'is-playing'}`}
        onClick={alternarAudio}
        title={mutado ? "Ativar Trilha Sonora" : "Desativar Trilha Sonora"}
      >
        <span className="audio-icon" aria-hidden="true">
          {mutado ? '🔇' : '🔊'}
        </span>
        <span className="audio-text-status">
          {mutado ? 'SOUND: OFF' : 'SOUND: ON'}
        </span>
      </button>
    </div>
  );
}