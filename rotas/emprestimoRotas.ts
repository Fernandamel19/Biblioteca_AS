import { Router } from "express";
import { EmprestimoServico } from "../servicos/emprestimoServico";

export function criarRotasEmprestimo(emprestimoServico: EmprestimoServico): Router {
  const router = Router();

  router.post("/", async function (req, res) {
    try {
      const livroId = req.body.livroId;
      const usuarioId = req.body.usuarioId;
      const emprestimo = await emprestimoServico.emprestar(
        Number(livroId),
        Number(usuarioId),
      );
      res.status(201).json(emprestimo);
    } catch (erro: any) {
      res.status(400).json({ erro: erro.message });
    }
  });

  router.post("/:id/devolver", async function (req, res) {
    try {
      const emprestimo = await emprestimoServico.devolver(Number(req.params.id));
      res.json(emprestimo);
    } catch (erro: any) {
      res.status(400).json({ erro: erro.message });
    }
  });

  router.get("/", async function (_req, res) {
    const emprestimos = await emprestimoServico.listar();
    res.json(emprestimos);
  });

  return router;
}