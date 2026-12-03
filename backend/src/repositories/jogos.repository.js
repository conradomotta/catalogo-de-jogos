import db from '../banco/conexao.js';

export const jogosRepository = {
    listar() {
        const consulta = db.prepare('SELECT * FROM jogos');
        return consulta.all();
    },

    criar({ titulo, categoria, plataforma, criado_em}) {
        const consulta = db.prepare("INSERT INTO jogos (titulo, categoria, plataforma, criado_em) VALUES (?, ?, ?, ?)");
        return consulta.run(titulo, categoria, plataforma, criado_em);
    },

    buscarPorId(id) {
        const consulta = db.prepare("SELECT * FROM jogos WHERE id = ?");
        return consulta.get(id);
    }
};