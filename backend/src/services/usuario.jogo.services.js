import { usuarioJogoRepository } from '../repositories/usuario.jogo.repository.js';
import { usuarioService } from './usuario.services.js';
import { jogosService } from './jogos.service.js';
import { ErroDeConflito } from '../erros/erros.js';

export const usuarioJogoService = {

    criar(usuarioId, jogoId) {
        const usuario = usuarioService.buscarPorId(usuarioId);
        const jogo = jogosService.buscarPorId(jogoId);

        const resultado = usuarioJogoRepository.criar(usuario.id, jogo.id);

        // changes === 0 é pq tem duplicata
        if (resultado.changes === 0 ) {
            throw new ErroDeConflito('Este jogo já está na biblioteca do usuário.');
        }

        return {
            id: resultado.lastInsertRowid,
            usuario_id: usuario.id,
            jogo_id: jogo.id,
        };
    },

    listarPorUsuario(usuarioId) {
        const usuario = usuarioService.buscarPorId(usuarioId);
        return usuarioJogoRepository.listarPorUsuario(usuario.id);
    },
};