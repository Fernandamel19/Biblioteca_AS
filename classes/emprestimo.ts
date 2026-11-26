export class Emprestimo {
  constructor(
    public readonly id: number,
    public livroId: number,
    public usuarioId: number,
    public dataEmprestimo: Date,
    public dataDevolucao: Date | null,
  ) {}

  estaAtivo(): boolean {
    return this.dataDevolucao === null;
  }
}