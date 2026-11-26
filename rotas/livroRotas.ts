import { Router } from "express";
import { LivroServico } from "../servicos/livroServico";

export function criarRotasLivro(livroServico: LivroServico): Router {
  const router = Router();

  router.post("/", async function (req, res) {
    try {
      const titulo = req.body.titulo;
      const autor = req.body.autor;
      const livro = await livroServico.cadastrar(titulo, autor);
      res.status(201).json(livro);
    } catch (erro: any) {
      res.status(400).json({ erro: erro.message });
    }
  });

  router.get("/", async function (_req, res) {
    const livros = await livroServico.listar();
    res.json(livros);
  });

  return router;
}