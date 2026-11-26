import { Pool } from "pg";
import { Emprestimo } from "../classes/emprestimo";
import { EmprestimoRepositorio, DadosNovoEmprestimo } from "./emprestimoRepositorio";

export class EmprestimoRepositorioPostgres implements EmprestimoRepositorio {
  constructor(private readonly pool: Pool) {}

  async criar(dados: DadosNovoEmprestimo): Promise<Emprestimo> {
    const resultado = await this.pool.query(
      `INSERT INTO emprestimos (livro_id, usuario_id, data_emprestimo, data_devolucao)
       VALUES ($1, $2, $3, $4)
       RETURNING id, livro_id, usuario_id, data_emprestimo, data_devolucao`,
      [dados.livroId, dados.usuarioId, dados.dataEmprestimo, dados.dataDevolucao],
    );
    return this.paraEntidade(resultado.rows[0]);
  }

  async listarTodos(): Promise<Emprestimo[]> {
    const resultado = await this.pool.query(
      `SELECT id, livro_id, usuario_id, data_emprestimo, data_devolucao
       FROM emprestimos ORDER BY id`,
    );
    return resultado.rows.map(this.paraEntidade);
  }

  async buscarPorId(id: number): Promise<Emprestimo | null> {
    const resultado = await this.pool.query(
      `SELECT id, livro_id, usuario_id, data_emprestimo, data_devolucao
       FROM emprestimos WHERE id = $1`,
      [id],
    );
    if (resultado.rows.length === 0) return null;
    return this.paraEntidade(resultado.rows[0]);
  }

  async marcarComoDevolvido(id: number, dataDevolucao: Date): Promise<void> {
    await this.pool.query(
      `UPDATE emprestimos SET data_devolucao = $1 WHERE id = $2`,
      [dataDevolucao, id],
    );
  }

  private paraEntidade(linha: any): Emprestimo {
    return new Emprestimo(
      linha.id,
      linha.livro_id,
      linha.usuario_id,
      linha.data_emprestimo,
      linha.data_devolucao,
    );
  }
}