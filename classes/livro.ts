export class Livro {
  constructor(
    public readonly id: number,
    public titulo: string,
    public autor: string,
    public disponivel: boolean,
  ) {}
}