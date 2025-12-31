'use client';

import { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import 'katex/dist/katex.min.css';
import katex from 'katex';

interface FormulaComponentProps {
  latex: string;
  onEdit: (nouLatex: string) => void;
  onDelete: () => void;
}

export default function FormulaComponent({
  latex,
  onEdit,
  onDelete
}: FormulaComponentProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(latex);
  const [error, setError] = useState<string | null>(null);

  const renderLatex = (latexCode: string) => {
    try {
      return katex.renderToString(latexCode, {
        throwOnError: false,
        displayMode: false
      });
    } catch (e) {
      return latexCode;
    }
  };

  const handleSave = () => {
    try {
      // Validar que el LaTeX sigui vàlid
      katex.renderToString(editValue, { throwOnError: true });
      onEdit(editValue);
      setEditing(false);
      setError(null);
    } catch (e) {
      setError('LaTeX invàlid');
    }
  };

  const handleCancel = () => {
    setEditValue(latex);
    setEditing(false);
    setError(null);
  };

  if (editing) {
    return (
      <div className="formula-item editing">
        <div className="formula-edit">
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave();
              if (e.key === 'Escape') handleCancel();
            }}
            className="formula-input"
            autoFocus
            placeholder="Escriu LaTeX..."
          />
          {error && <span className="error">{error}</span>}
          <div className="formula-actions">
            <button onClick={handleSave} className="btn-save">
              ✓
            </button>
            <button onClick={handleCancel} className="btn-cancel">
              ✕
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="formula-item">
      <div
        className="formula-content"
        dangerouslySetInnerHTML={{ __html: renderLatex(latex) }}
      />
      <div className="formula-hover-actions">
        <button
          onClick={() => setEditing(true)}
          className="btn-icon"
          title="Editar"
        >
          <Pencil size={16} />
        </button>
        <button
          onClick={onDelete}
          className="btn-icon"
          title="Eliminar"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
