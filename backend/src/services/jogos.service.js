import { listarTodos } from '../repositories/jogos.repository.js';

export function listarJogos() {
    return listarTodos();         // Chama o repositório e devolve a lista.
    
}