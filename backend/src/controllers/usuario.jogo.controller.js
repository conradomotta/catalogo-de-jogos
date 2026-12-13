import { usuarioJogoService } from '../services/usuario.jogo.services.js';

export const usuarioJogoController = {
    criar(req, res) {
        const vinculo = usuarioJogoService.criar(req.params.id, req.body?.jogo_id);

        res.status(201).json(vinculo);
    },

    listar(req, res) {
        const jogos = usuarioJogoService.listarPorUsuario(req.params.id);
        res.json(jogos);
    },
};