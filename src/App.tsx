import { useState } from 'react';
import './App.css'
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';

// Imports das imagens de Janeiro
import janFront from './assets/Jan2026/front.jpg';
import janCostas from './assets/Jan2026/costas.jpg';
import janDireito from './assets/Jan2026/direito.jpg';
import janEsquerdo from './assets/Jan2026/esquerdo.jpg';

// Imports das imagens de Novembro
import novFront from './assets/Nov2025/front.jpg';
import novCostas from './assets/Nov2025/costas.jpg';
import novDireito from './assets/Nov2025/direito.jpg';
import novEsquerdo from './assets/Nov2025/esquerdo.jpg';

interface ComparisonSet {
  id: number;
  label: string;
  imgJan: string;
  imgNov: string;
}

const COMPARISONS: ComparisonSet[] = [
  { id: 1, label: 'Frontal', imgJan: janFront, imgNov: novFront },
  { id: 2, label: 'Costas', imgJan: janCostas, imgNov: novCostas },
  { id: 3, label: 'Lado Direito', imgJan: janDireito, imgNov: novDireito },
  { id: 4, label: 'Lado Esquerdo', imgJan: janEsquerdo, imgNov: novEsquerdo },
];

const DATA_NOV = { date: 'Novembro 2025', weight: 123.3, waist: 114, hips: 119 };
const DATA_JAN = { date: 'Janeiro 2026', weight: 115.9, waist: 103, hips: 112 };

// Posições separadas para Janeiro e Novembro
const POSITIONS = {
  jan: {
    waist: { top: '45%', left: '52%' },
    hips: { top: '55%', left: '56%' }
  },
  nov: {
    waist: { top: '45%', left: '48%' }, 
    hips: { top: '55%', left: '44%' }  
  }
};

interface MeasurePointProps {
  pos: { top: string; left: string };
  label: string;
  value: number;
  diff: string | number;
  showMeasures: boolean;
  showDiffs: boolean;
  side: 'left' | 'right';
  visible: boolean;
}

const MeasurePoint = ({ pos, label, value, diff, showMeasures, showDiffs, side, visible }: MeasurePointProps) => {
  if (!visible) return null;

  return (
    <div className={`measure-point-container ${side}`} style={{ top: pos.top, left: pos.left }}>
      <div className="dot">
        <div className="dot-ripple"></div>
        <div className="tooltip">
          <span className="tooltip-label">{label}</span>
          <span className="tooltip-value">{value} cm</span>
        </div>
      </div>
      {(showMeasures || (showDiffs && side === 'right')) && (
        <div className="measure-info">
          <div className="arrow-line"></div>
          <div className="info-content">
            {showMeasures && <span className="current-val">{value} cm</span>}
            {showDiffs && side === 'right' && <span className="diff-val">{diff} cm</span>}
          </div>
        </div>
      )}
    </div>
  );
};

function App() {
  const [currentView, setCurrentView] = useState<ComparisonSet>(COMPARISONS[0]);
  const [showMeasures, setShowMeasures] = useState(true);
  const [showDiffs, setShowDiffs] = useState(false);
  const [sliderPos, setSliderPos] = useState(50);

  const diffWeight = (DATA_JAN.weight - DATA_NOV.weight).toFixed(1);
  const diffWaist = DATA_JAN.waist - DATA_NOV.waist;
  const diffHips = DATA_JAN.hips - DATA_NOV.hips;

  // Helper para verificar visibilidade com base na posição individual de cada ponto
  const isVisible = (side: 'left' | 'right', pointPos: string) => {
    const posPercent = parseFloat(pointPos);
    return side === 'left' ? sliderPos > posPercent : sliderPos < posPercent;
  };

  return (
    <main className="app-container">
      <header className="header">
        <h1>Minha Jornada</h1>
        <div className="weight-badge">
          <span className="badge-item">Perda de Peso: <span className="highlight">{Math.abs(Number(diffWeight))} kg</span></span>
        </div>
      </header>
      
      <div className="toggles-container">
        <button 
          className={`toggle-btn ${showMeasures ? 'active' : ''}`}
          onClick={() => setShowMeasures(!showMeasures)}
        >
          Mostrar Medidas
        </button>
        <button 
          className={`toggle-btn ${showDiffs ? 'active' : ''}`}
          onClick={() => setShowDiffs(!showDiffs)}
        >
          Mostrar Diferenças
        </button>
      </div>

      <div className="slider-wrapper">
        <ReactCompareSlider
          onPositionChange={(pos) => setSliderPos(pos)}
          itemOne={
            <div className="slider-item">
              <ReactCompareSliderImage src={currentView.imgNov} alt="Nov 2025" />
              <div className="label left" style={{ opacity: sliderPos > 10 ? 1 : 0 }}>
                Nov 2025 ({DATA_NOV.weight}kg)
              </div>
              
              <MeasurePoint 
                pos={POSITIONS.nov.waist} label="Cintura" value={DATA_NOV.waist} 
                diff="0" showMeasures={showMeasures} showDiffs={false} 
                side="left" visible={isVisible('left', POSITIONS.nov.waist.left)}
              />
              <MeasurePoint 
                pos={POSITIONS.nov.hips} label="Quadril" value={DATA_NOV.hips} 
                diff="0" showMeasures={showMeasures} showDiffs={false} 
                side="left" visible={isVisible('left', POSITIONS.nov.hips.left)}
              />
            </div>
          }
          itemTwo={
            <div className="slider-item">
              <ReactCompareSliderImage src={currentView.imgJan} alt="Jan 2026" />
              <div className="label right" style={{ opacity: sliderPos < 90 ? 1 : 0 }}>
                Jan 2026 ({DATA_JAN.weight}kg)
              </div>

              <MeasurePoint 
                pos={POSITIONS.jan.waist} label="Cintura" value={DATA_JAN.waist} 
                diff={diffWaist} showMeasures={showMeasures} showDiffs={showDiffs} 
                side="right" visible={isVisible('right', POSITIONS.jan.waist.left)}
              />
              <MeasurePoint 
                pos={POSITIONS.jan.hips} label="Quadril" value={DATA_JAN.hips} 
                diff={diffHips} showMeasures={showMeasures} showDiffs={showDiffs} 
                side="right" visible={isVisible('right', POSITIONS.jan.hips.left)}
              />
            </div>
          }
          style={{ width: '100%', height: '100%', borderRadius: '24px' }}
        />
      </div>

      <nav className="navigation-menu">
        {COMPARISONS.map((comp) => (
          <button
            key={comp.id}
            className={`nav-button ${currentView.id === comp.id ? 'active' : ''}`}
            onClick={() => setCurrentView(comp)}
          >
            {comp.id}
          </button>
        ))}
      </nav>

      <footer className="footer">
        <p>Progresso constante é o segredo do sucesso.</p>
      </footer>
    </main>
  )
}

export default App
