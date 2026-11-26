import express from "express";

import { pool } from "./BancoDados/BancoDados";

import { LivroRepositorioPostgres } from "./Repositorios/livroRepositorioPostgres";
import { UsuarioRepositorioPostgres } from "./Repositorios/usuarioRepositorioPostgres";
import { EmprestimoRepositorioPostgres } from "./Repositorios/emprestimoRepositorioPostgres";

import { LivroServico } from "./servicos/livroServico";
import { UsuarioServico } from "./servicos/usuarioServico";
import { EmprestimoServico } from "./servicos/emprestimoServico";

import { criarRotasLivro } from "./rotas/livroRotas";
import { criarRotasUsuario } from "./rotas/usuarioRotas";
import { criarRotasEmprestimo } from "./rotas/emprestimoRotas";

const repositorioLivro = new LivroRepositorioPostgres(pool);
const repositorioUsuario = new UsuarioRepositorioPostgres(pool);
const repositorioEmprestimo = new EmprestimoRepositorioPostgres(pool);

const livroServico = new LivroServico(repositorioLivro);
const usuarioServico = new UsuarioServico(repositorioUsuario);
const emprestimoServico = new EmprestimoServico(
  repositorioEmprestimo,
  repositorioLivro,
  repositorioUsuario,
);

const app = express();
app.use(express.json());

app.use("/livros", criarRotasLivro(livroServico));
app.use("/usuarios", criarRotasUsuario(usuarioServico));
app.use("/emprestimos", criarRotasEmprestimo(emprestimoServico));

app.get("/", function (_req, res) {
  res.json({ status: "ok", sistema: "Biblioteca - Monolito em camadas" });
});

let porta = process.env.PORT;
if (porta === undefined) {
  porta = "3000";
}

app.listen(porta, function () {
  console.log("Servidor rodando em http://localhost:" + porta);
});