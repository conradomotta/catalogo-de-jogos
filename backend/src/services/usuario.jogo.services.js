import { usuarioJogoRepository } from '../repositories/usuario.jogo.repository.js';
import { usuarioService } from './usuario.services.js';
import { jogosService } from './jogos.service.js';
import { ErroDaAplicacao } from '../erros/erros.js';

export const usuarioJogoService = {
    criar(usuarioId, jogoId) {
        const usuario = usuarioService.buscarPorId(usuarioId);
        const jogo = jogosService.buscarPorId(jogoId);

        try {
            const resultado = usuarioJogoRepository.criar(usuario.id, jogo.id);

        return {
            id: resultado.lastInsertRowid,
            usuario_id: usuario.id,
            jogo_id: jogo.id,
        };} catch (erro) {
            if (erro.code === 'ERR_SQLITE_ERROR' && erro.errcode === 2067) {
                throw new ErroDaAplicacao('Este jogo já está na biblioteca do usuário', 409);
            }
            throw erro;
        }
    },

    listarPorUsuario(usuarioId) {
        const usuario = usuarioService.buscarPorId(usuarioId);
        return usuarioJogoRepository.listarPorUsuario(usuario.id);
    },
};