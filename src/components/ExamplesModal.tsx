import { useEffect } from 'react';

interface ExamplesModalProps {
  onClose: () => void;
}

export function ExamplesModal({ onClose }: ExamplesModalProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleExampleClick = (example: string) => {
    navigator.clipboard.writeText(example);
    onClose();
  };

  return (
    <div className="help-modal-overlay" onClick={onClose}>
      <div className="help-modal examples-modal" onClick={(e) => e.stopPropagation()}>
        <div className="examples-modal-header">
          <button className="help-modal-close" onClick={onClose}>×</button>
          <h2>📖 Guia de Sintaxe - Input Manual</h2>
          <p className="examples-intro">Clique em qualquer exemplo para copiar para a área de transferência</p>
        </div>
        <div className="examples-modal-content">

          <div className="help-section">
            <h3>🔢 Números Básicos</h3>
            <div className="examples-grid">
              <div className="example-item" onClick={() => handleExampleClick('25')}>
                <code>25</code>
                <span>Pikachu</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('3; 6; 25')}>
                <code>3; 6; 25</code>
                <span>Múltiplos Pokémon</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('1-25')}>
                <code>1-25</code>
                <span>Range (Bulbasaur a Pikachu)</span>
              </div>
            </div>
          </div>

          <div className="help-section">
            <h3>📝 Nomes de Pokémon</h3>
            <div className="examples-grid">
              <div className="example-item" onClick={() => handleExampleClick('charizard')}>
                <code>charizard</code>
                <span>Nome simples</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('pikachu; charizard')}>
                <code>pikachu; charizard</code>
                <span>Múltiplos nomes</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('lucario')}>
                <code>lucario</code>
                <span>Nome com L</span>
              </div>
            </div>
          </div>

          <div className="help-section">
            <h3>⚡ Formas Mega</h3>
            <div className="examples-grid">
              <div className="example-item" onClick={() => handleExampleClick('3-mega')}>
                <code>3-mega</code>
                <span>Mega Venusaur</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('6-megax')}>
                <code>6-megax</code>
                <span>Mega Charizard X</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('6-megay')}>
                <code>6-megay</code>
                <span>Mega Charizard Y</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('448-megaz')}>
                <code>448-megaz</code>
                <span>Mega Lucario Z</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('6-x')}>
                <code>6-x</code>
                <span>Atalho para Mega X</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('6-y')}>
                <code>6-y</code>
                <span>Atalho para Mega Y</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('448-z')}>
                <code>448-z</code>
                <span>Atalho para Mega Z</span>
              </div>
            </div>
          </div>

          <div className="help-section">
            <h3>🌟 Outras Formas</h3>
            <div className="examples-grid">
              <div className="example-item" onClick={() => handleExampleClick('6-giga')}>
                <code>6-giga</code>
                <span>Gigantamax Charizard</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('25-alola')}>
                <code>25-alola</code>
                <span>Pikachu de Alola</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('20-galar')}>
                <code>20-galar</code>
                <span>Raticate de Galar</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('89-hisui')}>
                <code>89-hisui</code>
                <span>Muk de Hisui</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('384-therian')}>
                <code>384-therian</code>
                <span>Landorus Therian</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('480-origin')}>
                <code>480-origin</code>
                <span>Giratina Origin</span>
              </div>
            </div>
          </div>

          <div className="help-section">
            <h3>🏷️ Sufixos TCG</h3>
            <div className="examples-grid">
              <div className="example-item" onClick={() => handleExampleClick('25-ex')}>
                <code>25-ex</code>
                <span>Pikachu EX</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('6-gx')}>
                <code>6-gx</code>
                <span>Charizard GX</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('25-v')}>
                <code>25-v</code>
                <span>Pikachu V</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('6-vmax')}>
                <code>6-vmax</code>
                <span>Charizard VMAX</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('150-vstar')}>
                <code>150-vstar</code>
                <span>Mewtwo VSTAR</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('3-break')}>
                <code>3-break</code>
                <span>Venusaur BREAK</span>
              </div>
            </div>
          </div>

          <div className="help-section">
            <h3>🔀 Compostos (Forma + Sufixo)</h3>
            <div className="examples-grid">
              <div className="example-item" onClick={() => handleExampleClick('3-mega-ex')}>
                <code>3-mega-ex</code>
                <span>Mega Venusaur EX</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('6-megax-ex')}>
                <code>6-megax-ex</code>
                <span>Mega Charizard X EX</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('6-megay-gx')}>
                <code>6-megay-gx</code>
                <span>Mega Charizard Y GX</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('448-megaz-v')}>
                <code>448-megaz-v</code>
                <span>Mega Lucario Z V</span>
              </div>
            </div>
          </div>

          <div className="help-section">
            <h3>👤 Trainers</h3>
            <div className="examples-grid">
              <div className="example-item" onClick={() => handleExampleClick('t:i:Poke Ball')}>
                <code>t:i:Poke Ball</code>
                <span>Item: Poké Ball</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('t:i:Great Ball')}>
                <code>t:i:Great Ball</code>
                <span>Item: Great Ball</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('t:a:Boss\'s Orders')}>
                <code>t:a:Boss's Orders</code>
                <span>Apoiador: Boss's Orders</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('t:e:Stadium')}>
                <code>t:e:Stadium</code>
                <span>Estádio</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('t:f:Tool')}>
                <code>t:f:Tool</code>
                <span>Ferramenta</span>
              </div>
            </div>
            <p className="examples-note">
              <strong>Tipos:</strong> <code>i</code> = Item, <code>a</code> = Apoiador, <code>e</code> = Estádio, <code>f</code> = Ferramenta
            </p>
          </div>

          <div className="help-section">
            <h3>⚡ Energies</h3>
            <div className="examples-grid">
              <div className="example-item" onClick={() => handleExampleClick('e:b:grama')}>
                <code>e:b:grama</code>
                <span>Energia Básica Grama</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('e:b:fogo')}>
                <code>e:b:fogo</code>
                <span>Energia Básica Fogo</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('e:b:agua')}>
                <code>e:b:agua</code>
                <span>Energia Básica Água</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('e:b:eletrico')}>
                <code>e:b:eletrico</code>
                <span>Energia Básica Elétrico</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('e:b:psiquico')}>
                <code>e:b:psiquico</code>
                <span>Energia Básica Psíquico</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('e:b:lutador')}>
                <code>e:b:lutador</code>
                <span>Energia Básica Lutador</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('e:b:sombrio')}>
                <code>e:b:sombrio</code>
                <span>Energia Básica Sombrio</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('e:b:metal')}>
                <code>e:b:metal</code>
                <span>Energia Básica Metal</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('e:b:fada')}>
                <code>e:b:fada</code>
                <span>Energia Básica Fada</span>
              </div>
            </div>
            <p className="examples-note">
              <strong>Tipos:</strong> <code>b</code> = Básica, <code>e</code> = Especial
            </p>
          </div>

          <div className="help-section">
            <h3>🎯 Nomes com Formas</h3>
            <div className="examples-grid">
              <div className="example-item" onClick={() => handleExampleClick('mega charizard x')}>
                <code>mega charizard x</code>
                <span>Mega Charizard X</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('mega lucario z')}>
                <code>mega lucario z</code>
                <span>Mega Lucario Z</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('charizard giga')}>
                <code>charizard giga</code>
                <span>Charizard Gigantamax</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('pikachu alola')}>
                <code>pikachu alola</code>
                <span>Pikachu de Alola</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('charizard ex')}>
                <code>charizard ex</code>
                <span>Charizard EX</span>
              </div>
            </div>
          </div>

          <div className="help-section">
            <h3>🎲 Mistos</h3>
            <div className="examples-grid">
              <div className="example-item" onClick={() => handleExampleClick('3-mega; 6-megax; 25-alola')}>
                <code>3-mega; 6-megax; 25-alola</code>
                <span>Pokémon + Formas</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('t:i:Poke Ball; e:b:grama; 25')}>
                <code>t:i:Poke Ball; e:b:grama; 25</code>
                <span>Trainer + Energy + Pokémon</span>
              </div>
              <div className="example-item" onClick={() => handleExampleClick('mega charizard x; lucario; pikachu')}>
                <code>mega charizard x; lucario; pikachu</code>
                <span>Nomes com formas</span>
              </div>
            </div>
          </div>

          <div className="help-section">
            <h3>💡 Dicas</h3>
            <ul>
              <li>Use <strong>ponto e vírgula (;)</strong> para separar múltiplos itens</li>
              <li>Use <strong>hífen (-)</strong> ou <strong>espaço</strong> para separar número de forma/sufixo</li>
              <li>Formas podem ser combinadas: <code>mega-x</code> = <code>megax</code></li>
              <li>Atalhos: <code>x</code> = <code>megax</code>, <code>y</code> = <code>megay</code>, <code>z</code> = <code>megaz</code></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}