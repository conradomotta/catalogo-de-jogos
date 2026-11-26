import db from '../banco/conexao.js';

export function listarTodos() {
    const consulta = db.prepare('SELECT * FROM jogos');
    return consulta.all();
}

