import { usuarioJogoService } from '../services/usuario.jogo.services.js';

export const usuarioJogoController = {

    criar(req, res) {
        res.status(201).json(usuarioJogoService.criar(req.params.id, req.body?.jogo_id));
    },

    listar(req, res) {
        res.json(usuarioJogoService.listarPorUsuario(req.params.id));
    },

    atualizar(req, res) {
        usuarioJogoService.atualizar(req.params.id, req.params.jogoId, req.body);
        res.status(204).end()
    },

    remover(req, res) {
        usuarioJogoService.remover(req.params.id, req.params.jogoId);
        res.status(204).end();
    },
};