import { ErroDaAplicacao, ErroDeValidacao, ErroNaoEncontrado } from "../erros/erros.js";
import { usuarioRepository } from "../repositories/usuario.repository.js";

function cpfValido(cpf) {
    if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) {
        return false;
    }

    for (const tamanho of [9, 10]) {
        let soma = 0;

        for (let i = 0; i < tamanho; i++) {
            soma += Number(cpf[i]) * (tamanho + 1 - i);
        }

        const digito = ((soma * 10) % 11) % 10;

        if (digito !== Number(cpf[tamanho])) {
            return false;
        }
    }

    return true;
}

export const usuarioService = {

    criar({ nome, dataNascimento, cpf, genero} = {}) {
        const campos = { nome, dataNascimento, cpf, genero };

        for (const [campo, valor] of Object.entries(campos)) {
            if (typeof valor !== 'string' || valor.trim() === '') {
                throw new ErroDeValidacao(`Informe o campo ${campo}.`);
            }
        }

        const cpfLimpo = cpf.trim().replace(/[.-]/g, '');

            if (!cpfValido(cpfLimpo)) {
                throw new ErroDeValidacao('CPF inválido.');
            }

            if (usuarioRepository.buscarPorCpf(cpfLimpo)) {
                throw new ErroDaAplicacao('CPF já cadastrado.', 409)
            }

        const resultado = usuarioRepository.criar({
            nome: nome.trim(),
            dataNascimento: dataNascimento.trim(),
            cpf: cpfLimpo,
            genero: genero.trim(),
        });

        return usuarioService.buscarPorId(resultado.lastInsertRowid);
    },

    buscarPorId(id) {
        const idNumero = Number(id);

        if(!Number.isSafeInteger(idNumero) || idNumero <= 0) {
            throw new ErroDeValidacao('Informe um ID de usuário inteiro positivo.');
        }

        const usuario = usuarioRepository.buscarPorId(idNumero);

        if(!usuario) {
            throw new ErroNaoEncontrado('Usuário não encontrado.');
        }

        return usuario;
    },
};