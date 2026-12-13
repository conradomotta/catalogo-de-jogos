import db from '../banco/conexao.js';

export const usuarioRepository = {
    criar({ nome, dataNascimento, cpf, genero}) {
        return db.prepare('INSERT INTO usuarios (nome, dataNascimento, cpf, genero) VALUES (?, ?, ?, ?)')
        .run(nome, dataNascimento, cpf, genero);
    },

    buscarPorId(id) {
        return db.prepare('SELECT * FROM usuarios WHERE id = ?')
        .get(id);
    },

    buscarPorCpf(cpf) {
        return db.prepare('SELECT id FROM usuarios WHERE cpf = ?').get(cpf);
    },
};