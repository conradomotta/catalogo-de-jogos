import { jogosService } from '../services/jogos.service.js';

export const jogosController = {
    listar(req, res) {
        const jogos = jogosService.listar(); // O controller recebe a lista.
        res.status(200).json(jogos);          // O navegador recebe o JSON.
    },
    
    criar(req, res) {
        // req.body vai trazer os dados que o cliente enviou
        res.status(201).json(jogosService.criar(req.body));
    },
    
    buscarPorId(req, res) {
        res.status(200).json(jogosService.buscarPorId(req.params.id));
    },

    atualizar(req, res) {
        jogosService.atualizar(req.params.id, req.body);
        res.status(204).end();
    },

    remover(req, res) {
        jogosService.remover(req.params.id);
        res.status(204).end();
    } 
};
