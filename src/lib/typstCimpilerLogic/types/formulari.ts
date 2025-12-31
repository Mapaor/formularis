export interface Formula {
  id: string;
  latex: string;
}

export interface Subtema {
  id: string;
  nom: string;
  formules: Formula[];
}

export interface Tema {
  id: string;
  nom: string;
  subtemes: Subtema[];
}

export interface Formulari {
  temes: Tema[];
}
