import { Emprestimo } from "../classes/emprestimo";
export interface DadosNovoEmprestimo {
  livroId: number;
  usuarioId: number;
  dataEmprestimo: Date;
  dataDevolucao: Date | null;
}

export interface EmprestimoRepositorio {
  criar(dados: DadosNovoEmprestimo): Promise<Emprestimo>;
  listarTodos(): Promise<Emprestimo[]>;
  buscarPorId(id: number): Promise<Emprestimo | null>;
  marcarComoDevolvido(id: number, dataDevolucao: Date): Promise<void>;
}