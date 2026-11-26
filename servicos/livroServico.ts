import { Livro } from "../classes/livro";
import { LivroRepositorio } from "../Repositorios/livroRepositorio";

export class LivroServico {
  constructor(private readonly repositorioLivro: LivroRepositorio) {}

  async cadastrar(titulo: string, autor: string): Promise<Livro> {
    if (!titulo || !autor) {
      throw new Error("Título e autor são obrigatórios.");
    }
    return this.repositorioLivro.criar({ titulo, autor, disponivel: true });
  }

  async listar(): Promise<Livro[]> {
    return this.repositorioLivro.listarTodos();
  }
}