import { Usuario } from "../classes/usuario";
import { UsuarioRepositorio } from "../Repositorios/usuarioRepositorio";

export class UsuarioServico {
  constructor(private readonly repositorioUsuario: UsuarioRepositorio) {}

  async cadastrar(nome: string, email: string): Promise<Usuario> {
    if (!nome || !email) {
      throw new Error("Nome e email são obrigatórios.");
    }
    return this.repositorioUsuario.criar({ nome, email });
  }
}