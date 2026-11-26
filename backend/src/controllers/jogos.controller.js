import { listarJogos as listarJogosDoService } from '../services/jogos.service.js';

export function listarJogos(req, res) {
    const jogos = listarJogosDoService();
    res.json(jogos);
};
