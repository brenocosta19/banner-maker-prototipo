export type UserRole = "grupo" | "grafica";

export interface Profile {
  id: string;
  role: UserRole;
  grupo_nome: string | null;
  created_at: string;
}

export interface BannerData {
  id?: string;
  grupo_id?: string;
  grupo_nome: string;
  available?: boolean;

  titulo: string;
  autores: string;
  orientadores: string;

  problema_p1: string;
  problema_p2: string;
  problema_p3: string;

  proposta_p1: string;
  proposta_p2: string;
  proposta_p3: string;

  tec_intro: string;
  tec_lista: string;
  tec_final: string;

  resultados_p1: string;
  resultados_p2: string;
  resultados_p3: string;
  resultados_p4: string;

  grafico_titulo: string;
  grafico_valores: string;
  grafico_rotulos: string;
  grafico_fonte: string;

  referencias: string;
  evento: string;
  instituicao: string;

  created_at?: string;
  updated_at?: string;
}

export const defaultBannerData: Omit<BannerData, "grupo_id" | "grupo_nome"> = {
  titulo: "TÍTULO DO PROJETO",
  autores: "Nome 1, Nome 2, Nome 3, Nome 4",
  orientadores: "Prof. Nome Orientador",
  problema_p1: "Descreva aqui o problema que o projeto resolve.",
  problema_p2: "",
  problema_p3: "",
  proposta_p1: "Descreva aqui a proposta de solução do grupo.",
  proposta_p2: "",
  proposta_p3: "",
  tec_intro: "As tecnologias utilizadas no desenvolvimento foram:",
  tec_lista: "Tecnologia A\nTecnologia B\nTecnologia C",
  tec_final: "",
  resultados_p1: "Descreva aqui os resultados obtidos.",
  resultados_p2: "",
  resultados_p3: "",
  resultados_p4: "",
  grafico_titulo: "Gráfico 01: Exemplo de Gráfico",
  grafico_valores: "45,30,35,20,25,15",
  grafico_rotulos: "Jan,Fev,Mar,Abr,Mai,Jun",
  grafico_fonte: "Fonte: Autoria Própria (2025)",
  referencias:
    "SILVA, Fulano da. Introdução aos Sistemas Computacionais Complexos. São Paulo: Editora Horizonte Científico, 2018.\n\nSANTOS, Beltrano dos; OLIVEIRA, Maria Antonieta. Modelagem Matemática e Algoritmos Educacionais. Rio de Janeiro: Editora Saber & Ciência, 2020.",
  evento: "SEMANA DE TECNOLOGIA - 2026",
  instituicao: "Fundação Escola de Comércio Álvares Penteado - FECAP",
};