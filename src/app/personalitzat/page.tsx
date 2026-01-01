 'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useFormulari } from '@/lib/hooks/useFormulari';
import TemaComponent from '@/components/TemaComponent';

export default function PersonalitzatPage() {
  const {
    formulari,
    loaded,
    afegirTema,
    editarTema,
    eliminarTema,
    afegirSubtema,
    editarSubtema,
    eliminarSubtema,
    afegirFormula,
    editarFormula,
    eliminarFormula
  } = useFormulari();

  const [afegintTema, setAfegintTema] = useState(false);
  const [nouTemaNom, setNouTemaNom] = useState('');

  const handleAfegirTema = () => {
    if (nouTemaNom.trim()) {
      afegirTema(nouTemaNom.trim());
      setNouTemaNom('');
      setAfegintTema(false);
    }
  };

  return (
    <div className="container">
      <header className="page-header">
        <h1 className="page-title">Formulari Personalitzat</h1>
        <p className="page-subtitle">
          Crea el teu propi formulari de física. Les dades es guarden localment al teu navegador.
        </p>
      </header>

      <main className="formulari-content">
        {!loaded ? (
          <div className="loading-state">
            <p>Carregant formulari...</p>
          </div>
        ) : (
          <>
            {formulari.temes.map((tema) => (
          <TemaComponent
            key={tema.id}
            tema={tema}
            onEditNom={(nouNom) => editarTema(tema.id, nouNom)}
            onDelete={() => eliminarTema(tema.id)}
            onAfegirSubtema={(nom) => afegirSubtema(tema.id, nom)}
            onEditarSubtema={(subtemaId, nouNom) =>
              editarSubtema(tema.id, subtemaId, nouNom)
            }
            onEliminarSubtema={(subtemaId) => eliminarSubtema(tema.id, subtemaId)}
            onAfegirFormula={(subtemaId, latex) =>
              afegirFormula(tema.id, subtemaId, latex)
            }
            onEditarFormula={(subtemaId, formulaId, nouLatex) =>
              editarFormula(tema.id, subtemaId, formulaId, nouLatex)
            }
            onEliminarFormula={(subtemaId, formulaId) =>
              eliminarFormula(tema.id, subtemaId, formulaId)
            }
          />
        ))}

        {afegintTema ? (
          <div className="afegir-tema-form">
            <input
              type="text"
              value={nouTemaNom}
              onChange={(e) => setNouTemaNom(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAfegirTema();
                if (e.key === 'Escape') {
                  setNouTemaNom('');
                  setAfegintTema(false);
                }
              }}
              placeholder="Nom del tema (ex: Física de fluids)..."
              className="tema-input"
              autoFocus
            />
            <div className="form-actions">
              <button onClick={handleAfegirTema} className="btn-save">
                Afegir
              </button>
              <button
                onClick={() => {
                  setNouTemaNom('');
                  setAfegintTema(false);
                }}
                className="btn-cancel"
              >
                Cancel·lar
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setAfegintTema(true)}
            className="btn-add btn-add-tema"
          >
            <Plus size={16} /> Afegeix un tema
          </button>
        )}
          </>
        )}
      </main>
    </div>
  );
}