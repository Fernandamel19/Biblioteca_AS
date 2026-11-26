import { Pool } from "pg";

let host = process.env.DB_HOST;
if (host === undefined) {
  host = "localhost";
}

let porta = process.env.DB_PORT;
if (porta === undefined) {
  porta = "5432";
}

let usuario = process.env.DB_USER;
if (usuario === undefined) {
  usuario = "biblioteca";
}

let senha = process.env.DB_PASSWORD;
if (senha === undefined) {
  senha = "biblioteca123";
}

let nomeBanco = process.env.DB_NAME;
if (nomeBanco === undefined) {
  nomeBanco = "biblioteca";
}

export const pool = new Pool({
  host: host,
  port: Number(porta),
  user: usuario,
  password: senha,
  database: nomeBanco,
});