import { Emprestimo } from "../classes/emprestimo";
import { EmprestimoRepositorio } from "../Repositorios/emprestimoRepositorio";
import { LivroRepositorio } from "../Repositorios/livroRepositorio";
import { UsuarioRepositorio } from "../Repositorios/usuarioRepositorio";

export class EmprestimoServico {
  constructor(
    private readonly repositorioEmprestimo: EmprestimoRepositorio,
    private readonly repositorioLivro: LivroRepositorio,
    private readonly repositorioUsuario: UsuarioRepositorio,
  ) {}

  async emprestar(livroId: number, usuarioId: number): Promise<Emprestimo> {
    const livro = await this.repositorioLivro.buscarPorId(livroId);
    if (!livro) {
      throw new Error("Livro não encontrado.");
    }
    if (!livro.disponivel) {
      throw new Error("Livro não está disponível para empréstimo.");
    }

    const usuario = await this.repositorioUsuario.buscarPorId(usuarioId);
    if (!usuario) {
      throw new Error("Usuário não encontrado.");
    }

    const emprestimo = await this.repositorioEmprestimo.criar({
      livroId,
      usuarioId,
      dataEmprestimo: new Date(),
      dataDevolucao: null,
    });

    await this.repositorioLivro.atualizarDisponibilidade(livroId, false);

    return emprestimo;
  }

  async devolver(id: number): Promise<Emprestimo> {
    const emprestimo = await this.repositorioEmprestimo.buscarPorId(id);
    if (!emprestimo) {
      throw new Error("Empréstimo não encontrado.");
    }
    if (!emprestimo.estaAtivo()) {
      throw new Error("Esse empréstimo já foi devolvido.");
    }

    const dataDevolucao = new Date();
    await this.repositorioEmprestimo.marcarComoDevolvido(id, dataDevolucao);
    await this.repositorioLivro.atualizarDisponibilidade(emprestimo.livroId, true);

    emprestimo.dataDevolucao = dataDevolucao;
    return emprestimo;
  }

  async listar(): Promise<Emprestimo[]> {
    return this.repositorioEmprestimo.listarTodos();
  }
}