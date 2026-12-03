import db from '../banco/conexao.js';

export function listarTodos() {
    const consulta = db.prepare('SELECT * FROM jogos');
    return consulta.all();
}

export function inserirJogo({ titulo, categoria, plataforma, criado_em}) {
    const consulta = db.prepare("INSERT INTO jogos (titulo, categoria, plataforma, criado_em) VALUES (?, ?, ?, ?)");
    return consulta.run(titulo, categoria, plataforma, criado_em);
}