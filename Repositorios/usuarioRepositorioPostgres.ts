import { Pool } from "pg";
import { Usuario } from "../classes/usuario";
import { UsuarioRepositorio } from "./usuarioRepositorio";

export class UsuarioRepositorioPostgres implements UsuarioRepositorio {
  constructor(private readonly pool: Pool) {}

  async criar(usuario: Omit<Usuario, "id">): Promise<Usuario> {
    const resultado = await this.pool.query(
      `INSERT INTO usuarios (nome, email)
       VALUES ($1, $2)
       RETURNING id, nome, email`,
      [usuario.nome, usuario.email],
    );
    return this.paraEntidade(resultado.rows[0]);
  }

  async buscarPorId(id: number): Promise<Usuario | null> {
    const resultado = await this.pool.query(
      `SELECT id, nome, email FROM usuarios WHERE id = $1`,
      [id],
    );
    if (resultado.rows.length === 0) return null;
    return this.paraEntidade(resultado.rows[0]);
  }

  private paraEntidade(linha: any): Usuario {
    return new Usuario(linha.id, linha.nome, linha.email);
  }
}