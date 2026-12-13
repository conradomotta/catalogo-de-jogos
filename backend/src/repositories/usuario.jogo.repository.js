import db from '../banco/conexao.js';

export const usuarioJogoRepository = {
    criar(usuarioId, jogoId) {
        return db.prepare('INSERT INTO usuarios_jogos (usuario_id, jogo_id) VALUES (?, ?)')
        .run(usuarioId, jogoId);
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