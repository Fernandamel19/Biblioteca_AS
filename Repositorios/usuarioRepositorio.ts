import { Usuario } from "../classes/usuario";

export interface UsuarioRepositorio {
  criar(usuario: Omit<Usuario, "id">): Promise<Usuario>;
  buscarPorId(id: number): Promise<Usuario | null>;
}