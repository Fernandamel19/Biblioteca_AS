import { Pool } from "pg";
import { Livro } from "../classes/livro";
import { LivroRepositorio } from "./livroRepositorio";

export class LivroRepositorioPostgres implements LivroRepositorio {
  constructor(private readonly pool: Pool) {}

  async criar(livro: Omit<Livro, "id">): Promise<Livro> {
    const resultado = await this.pool.query(
      `INSERT INTO livros (titulo, autor, disponivel)
       VALUES ($1, $2, $3)
       RETURNING id, titulo, autor, disponivel`,
      [livro.titulo, livro.autor, livro.disponivel],
    );
    return this.paraEntidade(resultado.rows[0]);
  }

  async listarTodos(): Promise<Livro[]> {
    const resultado = await this.pool.query(
      `SELECT id, titulo, autor, disponivel FROM livros ORDER BY id`,
    );
    return resultado.rows.map(this.paraEntidade);
  }

  async buscarPorId(id: number): Promise<Livro | null> {
    const resultado = await this.pool.query(
      `SELECT id, titulo, autor, disponivel FROM livros WHERE id = $1`,
      [id],
    );
    if (resultado.rows.length === 0) return null;
    return this.paraEntidade(resultado.rows[0]);
  }

  async atualizarDisponibilidade(id: number, disponivel: boolean): Promise<void> {
    await this.pool.query(`UPDATE livros SET disponivel = $1 WHERE id = $2`, [
      disponivel,
      id,
    ]);
  }

  private paraEntidade(linha: any): Livro {
    return new Livro(linha.id, linha.titulo, linha.autor, linha.disponivel);
  }
}