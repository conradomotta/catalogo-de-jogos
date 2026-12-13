import { ErroDeValidacao, ErroNaoEncontrado } from '../erros/erros.js';
import { jogosRepository } from '../repositories/jogos.repository.js';

// Chama o repositório e devolve a lista
export const jogosService = {
    listar() {
        return jogosRepository.listar();
    },

    criar({ titulo, categoria, plataforma } = {}) {
        if (typeof titulo !== 'string' || titulo.trim() === '') {
            throw new ErroDeValidacao('Informe o título do jogo.');
        }
        if (typeof categoria !== 'string' || categoria.trim() === '') {
            throw new ErroDeValidacao('Informe a categoria do jogo.');
        }
        if (typeof plataforma !== 'string' || plataforma.trim() === '') {
            throw new ErroDeValidacao('Informe a plataforma do jogo.');
        }      
    
    const criado_em = new Date().toISOString() // gera a data de cadastro

    
        const resultado = jogosRepository.criar({
            titulo: titulo.trim(),
            categoria: categoria.trim(),
            plataforma: plataforma.trim(),
            criado_em,
        });
        return jogosService.buscarPorId(resultado.lastInsertRowid);
    },

    buscarPorId(id) {
        const idNumero = Number(id);

        if (!Number.isSafeInteger(idNumero) || idNumero <= 0) {
            throw new ErroDeValidacao("Informe um ID inteiro positivo.");
        }

        const jogo = jogosRepository.buscarPorId(idNumero);

        if (!jogo) {
            throw new ErroNaoEncontrado("Jogo não encontrado.");
        }
    
    return jogo;

    },
    
    atualizar(id, { titulo, categoria, plataforma, capa_url = null } = {}) {
        const jogo = jogosService.buscarPorId(id);

        if (typeof titulo !== 'string' || titulo.trim() === '') {
            throw new ErroDeValidacao('Informe o título do jogo.');
        }

        if (typeof categoria !== 'string' || categoria.trim() === '') {
            throw new ErroDeValidacao('Informe a categoria do jogo.');
        }

        if (typeof plataforma !== 'string' || plataforma.trim() === '') {
            throw new ErroDeValidacao('Informe a plataforma do jogo.');
        }   

    return jogosRepository.atualizar(jogo.id, {
        titulo: titulo.trim(),
        categoria: categoria.trim(),
        plataforma: plataforma.trim(),
        capa_url,
        });
    },

    remover(id) {
        const jogo = jogosService.buscarPorId(id);
        jogosRepository.remover(jogo.id);
        return jogo.id;
    },
};

