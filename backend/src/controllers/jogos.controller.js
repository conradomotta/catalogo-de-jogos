import { jogosService } from '../services/jogos.service.js';

export const jogosController = {
    listar(req, res) {
        const jogos = jogosService.listar(); // O controller recebe a lista.
        res.status(200).json(jogos);          // O navegador recebe o JSON.
    },
};
