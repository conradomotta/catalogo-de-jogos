import { jogosRepository } from '../repositories/jogos.repository.js';

// Chama o repositório e devolve a lista
export const jogosService = {
    listar() {
        return jogosRepository.listar();
    },
};

export function cadastrarJogo({ titulo, categoria, plataforma }) {
    const criado_em = new Date().toISOString();
}

