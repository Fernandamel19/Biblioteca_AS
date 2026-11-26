import { Router } from "express";
import { UsuarioServico } from "../servicos/usuarioServico";

export function criarRotasUsuario(usuarioServico: UsuarioServico): Router {
  const router = Router();

  router.post("/", async function (req, res) {
    try {
      const nome = req.body.nome;
      const email = req.body.email;
      const usuario = await usuarioServico.cadastrar(nome, email);
      res.status(201).json(usuario);
    } catch (erro: any) {
      res.status(400).json({ erro: erro.message });
    }
  });

  return router;
}