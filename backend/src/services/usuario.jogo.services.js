import { usuarioJogoRepository } from '../repositories/usuario.jogo.repository.js';
import { usuarioService } from './usuario.services.js';
import { jogosService } from './jogos.service.js';
import { ErroDeConflito, ErroDeValidacao, ErroNaoEncontrado } from '../erros/erros.js';

export const usuarioJogoService = {

    criar(usuarioId, jogoId) {
        const usuario = usuarioService.buscarPorId(usuarioId);
        const jogo = jogosService.buscarPorId(jogoId);

        const resultado = usuarioJogoRepository.criar(usuario.id, jogo.id);

        // changes === 0 é pq tem duplicata e ignora pois o vinculo ja existe (ON CONFLICT)
        if (resultado.changes === 0 ) {
            throw new ErroDeConflito('Este jogo já está na biblioteca do usuário.');
        }

        return {
            id: resultado.lastInsertRowid,
            usuario_id: usuario.id,
            jogo_id: jogo.id,
        };
    },

    atualizar(usuarioId, jogoId, { status, nota} = {}) {
        const usuario = usuarioService.buscarPorId(usuarioId);
        const jogo = jogosService.buscarPorId(jogoId);

        const vinculo = usuarioJogoRepository.buscarVinculo(usuario.id, jogo.id);

        if (!vinculo) {
            throw new ErroNaoEncontrado('Este jogo não está na biblioteca do usuário.');
        }

        const statusPermitidos = ['quero_jogar', 'jogando', 'concluido'];

        if (!statusPermitidos.includes(status)) {
            throw new ErroDeValidacao('O Status deve ser quero_jogar, jogando ou concluido.');
        }

        if(nota !== null && (!Number.isFinite(nota) || nota < 0 || nota > 10)) {
            throw new ErroDeValidacao('A nota deve ser um número entre 0 e 10 ou null.');
        }

        return usuarioJogoRepository.atualizar(vinculo.id, { status, nota });
    },

    remover(usuarioId, jogoId) {
        const usuario = usuarioService.buscarPorId(usuarioId);
        const jogo = jogosService.buscarPorId(jogoId);

        const vinculo = usuarioJogoRepository.buscarVinculo(usuario.id, jogo.id);

        if (!vinculo) {
            throw new ErroNaoEncontrado('Este jogo não está na biblioteca do usuário.');
    }

        return usuarioJogoRepository.remover(vinculo.id);
    },

    listarPorUsuario(usuarioId) {
        const usuario = usuarioService.buscarPorId(usuarioId);

        return usuarioJogoRepository.listarPorUsuario(usuario.id);
    },
};