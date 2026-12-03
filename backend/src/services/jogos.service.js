import { ErroDeValidacao } from '../erros/erros.js';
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

    return jogosRepository.criar({
        titulo: titulo.trim(),
        categoria: categoria.trim(),
        plataforma: plataforma.trim(),
        criado_em,
        });
    },
};

