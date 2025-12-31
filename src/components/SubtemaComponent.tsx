'use client';

import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { Subtema as SubtemaType } from '@/lib/typstCimpilerLogic/types/formulari';
import FormulaComponent from './FormulaComponent';

interface SubtemaComponentProps {
  subtema: SubtemaType;
  temaId: string;
  onEditNom: (nouNom: string) => void;
  onDelete: () => void;
  onAfegirFormula: (latex: string) => void;
  onEditarFormula: (formulaId: string, nouLatex: string) => void;
  onEliminarFormula: (formulaId: string) => void;
}

export default function SubtemaComponent({
  subtema,
  temaId,
  onEditNom,
  onDelete,
  onAfegirFormula,
  onEditarFormula,
  onEliminarFormula
}: SubtemaComponentProps) {
  const [editingNom, setEditingNom] = useState(false);
  const [nomValue, setNomValue] = useState(subtema.nom);
  const [afegint, setAfegint] = useState(false);
  const [nouLatex, setNouLatex] = useState('');

  const handleSaveNom = () => {
    if (nomValue.trim()) {
      onEditNom(nomValue.trim());
      setEditingNom(false);
    }
  };

  const handleAfegirFormula = () => {
    if (nouLatex.trim()) {
      onAfegirFormula(nouLatex.trim());
      setNouLatex('');
      setAfegint(false);
    }
  };

  return (
    <div className="subtema">
      <div className="subtema-header">
        {editingNom ? (
          <input
            type="text"
            value={nomValue}
            onChange={(e) => setNomValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSaveNom();
              if (e.key === 'Escape') {
                setNomValue(subtema.nom);
                setEditingNom(false);
              }
            }}
            onBlur={handleSaveNom}
            className="subtema-title-input"
            autoFocus
          />
        ) : (
          <h3 onClick={() => setEditingNom(true)} className="subtema-title">
            {subtema.nom}
          </h3>
        )}
        <button
          onClick={onDelete}
          className="btn-delete-subtle"
          title="Eliminar subtema"
        >
          <X size={16} />
        </button>
      </div>

      <div className="formules-list">
        {subtema.formules.map((formula) => (
          <FormulaComponent
            key={formula.id}
            latex={formula.latex}
            onEdit={(nouLatex) => onEditarFormula(formula.id, nouLatex)}
            onDelete={() => onEliminarFormula(formula.id)}
          />
        ))}
      </div>

      {afegint ? (
        <div className="afegir-formula-form">
          <input
            type="text"
            value={nouLatex}
            onChange={(e) => setNouLatex(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAfegirFormula();
              if (e.key === 'Escape') {
                setNouLatex('');
                setAfegint(false);
              }
            }}
            placeholder="Escriu LaTeX (ex: E = mc^2)..."
            className="formula-input"
            autoFocus
          />
          <div className="form-actions">
            <button onClick={handleAfegirFormula} className="btn-save">
              Afegir
            </button>
            <button
              onClick={() => {
                setNouLatex('');
                setAfegint(false);
              }}
              className="btn-cancel"
            >
              Cancel·lar
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setAfegint(true)}
          className="btn-add"
        >
          <Plus size={16} /> Afegeix una fórmula
        </button>
      )}
    </div>
  );
}
