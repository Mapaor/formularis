'use client';

import { useState, useEffect } from 'react';
import { Formulari, Tema, Subtema, Formula } from '@/lib/typstCimpilerLogic/types/formulari';

const STORAGE_KEY = 'formulari-personalitzat';

const formulariInicial: Formulari = {
  temes: []
};

export function useFormulari() {
  const [formulari, setFormulari] = useState<Formulari>(() => {
    if (typeof window === 'undefined') {
      return formulariInicial;
    }
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Error carregant formulari:', e);
      }
    }
    return formulariInicial;
  });
  const [loaded, setLoaded] = useState(true);

  // Guardar a localStorage
  useEffect(() => {
    if (loaded && typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formulari));
    }
  }, [formulari, loaded]);

  const afegirTema = (nom: string) => {
    const nouTema: Tema = {
      id: `tema-${Date.now()}`,
      nom,
      subtemes: []
    };
    setFormulari(prev => ({
      ...prev,
      temes: [...prev.temes, nouTema]
    }));
  };

  const editarTema = (temaId: string, nouNom: string) => {
    setFormulari(prev => ({
      ...prev,
      temes: prev.temes.map(tema =>
        tema.id === temaId ? { ...tema, nom: nouNom } : tema
      )
    }));
  };

  const eliminarTema = (temaId: string) => {
    setFormulari(prev => ({
      ...prev,
      temes: prev.temes.filter(tema => tema.id !== temaId)
    }));
  };

  const afegirSubtema = (temaId: string, nom: string) => {
    const nouSubtema: Subtema = {
      id: `subtema-${Date.now()}`,
      nom,
      formules: []
    };
    setFormulari(prev => ({
      ...prev,
      temes: prev.temes.map(tema =>
        tema.id === temaId
          ? { ...tema, subtemes: [...tema.subtemes, nouSubtema] }
          : tema
      )
    }));
  };

  const editarSubtema = (temaId: string, subtemaId: string, nouNom: string) => {
    setFormulari(prev => ({
      ...prev,
      temes: prev.temes.map(tema =>
        tema.id === temaId
          ? {
              ...tema,
              subtemes: tema.subtemes.map(subtema =>
                subtema.id === subtemaId ? { ...subtema, nom: nouNom } : subtema
              )
            }
          : tema
      )
    }));
  };

  const eliminarSubtema = (temaId: string, subtemaId: string) => {
    setFormulari(prev => ({
      ...prev,
      temes: prev.temes.map(tema =>
        tema.id === temaId
          ? {
              ...tema,
              subtemes: tema.subtemes.filter(subtema => subtema.id !== subtemaId)
            }
          : tema
      )
    }));
  };

  const afegirFormula = (temaId: string, subtemaId: string, latex: string) => {
    const novaFormula: Formula = {
      id: `formula-${Date.now()}`,
      latex
    };
    setFormulari(prev => ({
      ...prev,
      temes: prev.temes.map(tema =>
        tema.id === temaId
          ? {
              ...tema,
              subtemes: tema.subtemes.map(subtema =>
                subtema.id === subtemaId
                  ? { ...subtema, formules: [...subtema.formules, novaFormula] }
                  : subtema
              )
            }
          : tema
      )
    }));
  };

  const editarFormula = (
    temaId: string,
    subtemaId: string,
    formulaId: string,
    nouLatex: string
  ) => {
    setFormulari(prev => ({
      ...prev,
      temes: prev.temes.map(tema =>
        tema.id === temaId
          ? {
              ...tema,
              subtemes: tema.subtemes.map(subtema =>
                subtema.id === subtemaId
                  ? {
                      ...subtema,
                      formules: subtema.formules.map(formula =>
                        formula.id === formulaId
                          ? { ...formula, latex: nouLatex }
                          : formula
                      )
                    }
                  : subtema
              )
            }
          : tema
      )
    }));
  };

  const eliminarFormula = (temaId: string, subtemaId: string, formulaId: string) => {
    setFormulari(prev => ({
      ...prev,
      temes: prev.temes.map(tema =>
        tema.id === temaId
          ? {
              ...tema,
              subtemes: tema.subtemes.map(subtema =>
                subtema.id === subtemaId
                  ? {
                      ...subtema,
                      formules: subtema.formules.filter(
                        formula => formula.id !== formulaId
                      )
                    }
                  : subtema
              )
            }
          : tema
      )
    }));
  };

  return {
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
  };
}
