import { ErroDaAplicacao } from '../erros/erros.js';

export function tratarErros(erro, req, res, next) {
    if (res.headersSent) {
        return next(erro);
    }

    if (erro instanceof ErroDaAplicacao) {
        return res.status(erro.statusCode).json({ mensagem: erro.message });
    }

    return res.status(500).json({ mensagem: "Erro interno do servidor."});

}