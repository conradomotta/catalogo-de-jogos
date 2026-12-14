import db from '../banco/conexao.js';

export const usuarioJogoRepository = {
    criar(usuarioId, jogoId) {
        return db.prepare('INSERT INTO usuarios_jogos (usuario_id, jogo_id) VALUES (?, ?) ON CONFLICT(usuario_id, jogo_id) DO NOTHING')
        .run(usuarioId, jogoId);
    },

    buscarVinculo(usuarioId, jogoId) {
        return db.prepare('SELECT id FROM usuarios_jogos WHERE usuario_id = ? AND jogo_id = ?')
        .get(usuarioId, jogoId);
    },

    atualizar(id, { status, nota}) {
        return db.prepare('UPDATE usuarios_jogos SET status = ?, nota = ? WHERE id = ?')
        .run(status, nota, id);
    },

    remover(id) {
        return db.prepare('DELETE FROM usuarios_jogos WHERE id = ?').run(id);
    },

    listarPorUsuario(usuarioId) {
        return db.prepare(`SELECT
                uj.id AS vinculo_id,
                j.id AS jogo_id,
                j.titulo,
                j.categoria,
                j.plataforma,
                j.capa_url,
                uj.status,
                uj.nota
            FROM usuarios_jogos AS uj
            JOIN jogos AS j ON j.id = uj.jogo_id
            WHERE uj.usuario_id = ?
            ORDER BY j.titulo, j.id
        `)
        .all(usuarioId);
    },
};