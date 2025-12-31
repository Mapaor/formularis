'use client';

import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { Tema as TemaType } from '@/lib/typstCimpilerLogic/types/formulari';
import SubtemaComponent from './SubtemaComponent';

interface TemaComponentProps {
  tema: TemaType;
  onEditNom: (nouNom: string) => void;
  onDelete: () => void;
  onAfegirSubtema: (nom: string) => void;
  onEditarSubtema: (subtemaId: string, nouNom: string) => void;
  onEliminarSubtema: (subtemaId: string) => void;
  onAfegirFormula: (subtemaId: string, latex: string) => void;
  onEditarFormula: (subtemaId: string, formulaId: string, nouLatex: string) => void;
  onEliminarFormula: (subtemaId: string, formulaId: string) => void;
}

export default function TemaComponent({
  tema,
  onEditNom,
  onDelete,
  onAfegirSubtema,
  onEditarSubtema,
  onEliminarSubtema,
  onAfegirFormula,
  onEditarFormula,
  onEliminarFormula
}: TemaComponentProps) {
  const [editingNom, setEditingNom] = useState(false);
  const [nomValue, setNomValue] = useState(tema.nom);
  const [afegintSubtema, setAfegintSubtema] = useState(false);
  const [nouSubtemaNom, setNouSubtemaNom] = useState('');

  const handleSaveNom = () => {
    if (nomValue.trim()) {
      onEditNom(nomValue.trim());
      setEditingNom(false);
    }
  };

  const handleAfegirSubtema = () => {
    if (nouSubtemaNom.trim()) {
      onAfegirSubtema(nouSubtemaNom.trim());
      setNouSubtemaNom('');
      setAfegintSubtema(false);
    }
  };

  return (
    <div className="tema">
      <div className="tema-header">
        {editingNom ? (
          <input
            type="text"
            value={nomValue}
            onChange={(e) => setNomValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSaveNom();
              if (e.key === 'Escape') {
                setNomValue(tema.nom);
                setEditingNom(false);
              }
            }}
            onBlur={handleSaveNom}
            className="tema-title-input"
            autoFocus
          />
        ) : (
          <h2 onClick={() => setEditingNom(true)} className="tema-title">
            {tema.nom}
          </h2>
        )}
        <button
          onClick={onDelete}
          className="btn-delete-subtle"
          title="Eliminar tema"
        >
          <X size={16} />
        </button>
      </div>

      <div className="subtemes-list">
        {tema.subtemes.map((subtema) => (
          <SubtemaComponent
            key={subtema.id}
            subtema={subtema}
            temaId={tema.id}
            onEditNom={(nouNom) => onEditarSubtema(subtema.id, nouNom)}
            onDelete={() => onEliminarSubtema(subtema.id)}
            onAfegirFormula={(latex) => onAfegirFormula(subtema.id, latex)}
            onEditarFormula={(formulaId, nouLatex) =>
              onEditarFormula(subtema.id, formulaId, nouLatex)
            }
            onEliminarFormula={(formulaId) =>
              onEliminarFormula(subtema.id, formulaId)
            }
          />
        ))}
      </div>

      {afegintSubtema ? (
        <div className="afegir-subtema-form">
          <input
            type="text"
            value={nouSubtemaNom}
            onChange={(e) => setNouSubtemaNom(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAfegirSubtema();
              if (e.key === 'Escape') {
                setNouSubtemaNom('');
                setAfegintSubtema(false);
              }
            }}
            placeholder="Nom del subtema..."
            className="subtema-input"
            autoFocus
          />
          <div className="form-actions">
            <button onClick={handleAfegirSubtema} className="btn-save">
              Afegir
            </button>
            <button
              onClick={() => {
                setNouSubtemaNom('');
                setAfegintSubtema(false);
              }}
              className="btn-cancel"
            >
              Cancel·lar
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setAfegintSubtema(true)}
          className="btn-add"
        >
          <Plus size={16} /> Afegeix un subtema
        </button>
      )}
    </div>
  );
}
