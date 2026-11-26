import { Livro } from "../classes/livro";

export interface LivroRepositorio {
  criar(livro: Omit<Livro, "id">): Promise<Livro>;
  listarTodos(): Promise<Livro[]>;
  buscarPorId(id: number): Promise<Livro | null>;
  atualizarDisponibilidade(id: number, disponivel: boolean): Promise<void>;
}