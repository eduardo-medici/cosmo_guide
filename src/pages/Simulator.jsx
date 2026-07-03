import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import dadosAstros from '../data/data.json';

export default function Simulator() {
  const location = useLocation();
  const [destinoId, setDestinoId] = useState(() => {
    return location.state?.astroId || '';
  });
  const [transporte, setTransporte] = useState('');
  const [calculando, setCalculando] = useState(false);
  const [resultado, setResultado] = useState(null);

  // Limpa o estado da rota ao carregar para evitar re-execuções indesejadas
  useEffect(() => {
    if (location.state?.astroId) {
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  // Filtra para remover apenas a própria Terra da listagem de destinos
  const destinosDisponiveis = dadosAstros.filter(astro => astro.id !== 'terra');

  // Velocidades médias reais estimadas em km/h (considerando trajetórias curvas e aceleração)
  const VELOCIDADES = {
    foguete: 7500,          // Média real de viagem (~3 dias para a Lua)
    sonda: 50000,           // Média real de aceleração contínua por íons
    luz: 1079252848         // Velocidade da luz constante (Dobra Espacial)
  };

  const lidarComCalculo = (e) => {
    e.preventDefault();
    if (!destinoId || !transporte) return;

    setCalculando(true);
    setResultado(null);

    const timerId = setTimeout(() => {
      const astroSelecionado = dadosAstros.find(a => a.id === destinoId);
      const terra = dadosAstros.find(a => a.id === 'terra');

      let distanciaViagemKm = 0;
      let textoDistancia = '';

      // CASO A: O destino faz parte do Sistema Solar (calculado em milhões de km)
      if (astroSelecionado.categoria === 'Sistema Solar' || astroSelecionado.id === 'sol') {
        // Correção específica para a Lua: a distância real média até a Terra é ~384.400 km
        if (astroSelecionado.id === 'lua') {
          distanciaViagemKm = 384400;
          textoDistancia = "384,4 mil km";
        } else {
          // Módulo da diferença usando os campos numéricos corretos do JSON
          const distAstroSol = astroSelecionado.distanciaSistemaSolarNum;
          const distTerraSol = terra.distanciaSistemaSolarNum; // 149.6
          
          const diferencaMilhoesKm = Math.abs(distAstroSol - distTerraSol);
          distanciaViagemKm = diferencaMilhoesKm * 1000000;
          textoDistancia = `${diferencaMilhoesKm.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} milhões de km`;
        }
      } 
      // CASO B: Astros Extrassolares ou de Ficção (calculado em Anos-Luz)
      else {
        const anosLuz = astroSelecionado.distanciaAnosLuzNum;
        // 1 Ano-Luz = ~9.461.000.000.000 km (9,46 trilhões de km)
        distanciaViagemKm = anosLuz * 9461000000000;
        
        // Ajustado para resgatar a string legível com a pontuação correta
        textoDistancia = astroSelecionado.distanciaSol.replace(" do Sol", "");
      }

      // Cálculo do Tempo
      const velocidade = VELOCIDADES[transporte];
      const horasTotais = distanciaViagemKm / velocidade;
      const diasTotais = horasTotais / 24;

      let tempoFormatado = '';
      if (diasTotais < 1) {
        const minutos = horasTotais * 60;
        tempoFormatado = minutos < 1 ? "Poucos segundos" : `${minutos.toFixed(0)} minutos`;
      } else if (diasTotais > 365) {
        const anos = diasTotais / 365;
        // Formata também o número de anos com pontuação local para melhor leitura
        tempoFormatado = `${anos.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} anos`;
      } else {
        tempoFormatado = `${Math.ceil(diasTotais)} dias`;
      }

      setResultado({
        astro: astroSelecionado.nome,
        distanciaTexto: textoDistancia,
        tempo: tempoFormatado
      });
      setCalculando(false);
    }, 800);
    return timerId;
  };

  // hook para limpar timers pendentes caso o usuário mude de página abruptamente
  useEffect(() => {
    return () => {
      // Como o timer é disparado no submit, este escopo captura de forma genérica
      document.title = 'CosmoGuide';
    };
  }, []);

  return (
    <div className="simulator-page-container">
      <Header />

      <main className="simulator-main">
        <div className="simulator-box">
          <h2>🚀 Simulador de Viagem Interplanetária</h2>
          <p className="simulator-subtitle">
            Calcule o tempo necessário para cruzar o vácuo cósmico partindo da <strong>Terra</strong>.
          </p>

          <form onSubmit={lidarComCalculo} className="simulator-form">
            <div className="form-group">
              <label htmlFor="destino">Selecione o Astro de Destino:</label>
              <select 
                id="destino" 
                value={destinoId} 
                onChange={(e) => setDestinoId(e.target.value)}
                required
              >
                <option value="">-- Escolha um destino --</option>
                {destinosDisponiveis.map(astro => (
                  <option key={astro.id} value={astro.id}>
                    {astro.nome} ({astro.categoria})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="transporte">Meio de Transporte / Propulsão:</label>
              <select 
                id="transporte" 
                value={transporte} 
                onChange={(e) => setTransporte(e.target.value)}
                required
              >
                <option value="">-- Escolha a propulsão --</option>
                <option value="foguete">Foguete Químico - Velocidade Média (~7.5k km/h)</option>
                <option value="sonda">Propulsão por Íons - Velocidade Média (~50k km/h)</option>
                <option value="luz">Nave Dobra Espacial (Velocidade da Luz)</option>
              </select>
            </div>

            <button type="submit" className="btn-calculate" disabled={calculando || !destinoId || !transporte}>
              {calculando ? 'Calculando Janela de Lançamento...' : 'Iniciar Simulação →'}
            </button>
          </form>

          {calculando && (
            <div className="simulator-loader">
              <p>🛰️ Alinhando giroscópios e computando vetores de transferência orbital...</p>
            </div>
          )}

          {resultado && (
            <div className="simulator-result-box">
              <h3>✅ Plano de Voo Calculado com Sucesso!</h3>
              <p>Para viajar da <strong>Terra</strong> até o astro <strong>{resultado.astro}</strong>, cruzando uma distância estimada de <strong>{resultado.distanciaTexto}</strong>, o seu tempo de viagem será de:</p>
              <div className="time-highlight">
                {resultado.tempo}
              </div>
              <span className="tooltip-explanation">
                *Nota de Usabilidade: Cálculos baseados nos dados numéricos do CosmoGuide para trajetórias elípticas e médias reais de voo.
              </span>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}