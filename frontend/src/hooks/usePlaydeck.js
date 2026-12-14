import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';
import { descricao, normalizar } from '../jogos';

export function usePlaydeck() {
    const [jogos, setJogos] = useState([]);
    const [extras, setExtras] = useState(new Map());
    const [usuario, setUsuario] = useState(null);
    const [modal, abrir] = useState(null);
    const [carregando, carregar] = useState(true);
    const [salvando, salvar] = useState(false);
    const [erro, setErro] = useState('');
    const [aviso, avisar] = useState('');
    const [falha, setFalha] = useState('');

    const atualizar = useCallback(async () => {
        carregar(true);
        setErro('');
        try {
            const id = localStorage.getItem('playdeck.perfil');
            const catalogo = await api.catalogo();
            const perfil = id ? await api.usuario(id) : null;
            const meus = perfil ? await api.listar(perfil.id) : [];
            const vinculos = new Map(meus.map(item => [item.jogo_id, item]));
            setJogos(catalogo.map(jogo => ({ ...jogo, vinculo: vinculos.get(jogo.id) })));
            setUsuario(perfil);
        } catch (e) {
            setErro(e.message);
        } finally {
            carregar(false);
        }
    }, []);

    useEffect(() => { atualizar(); }, [atualizar]);

    // Uma consulta por vez. A chave é o título, pois um jogo pode ser renomeado.
    useEffect(() => {
        const proximo = jogos.find(jogo => !descricao(jogo) && !extras.has(jogo.titulo));
        if (!proximo) return;
        const { titulo } = proximo;
        const controle = new AbortController();
        async function completar() {
            const dados = await api.buscarNaWikipedia(titulo, controle.signal)
                .catch(() => ({ erro: true }));
            if (!controle.signal.aborted) {
                setExtras(anteriores => new Map(anteriores).set(titulo, dados));
            }
        }
        completar();
        return () => controle.abort();
    }, [jogos, extras]);

    useEffect(() => {
        if (!aviso) return;
        const tempo = setTimeout(() => avisar(''), 4000);
        return () => clearTimeout(tempo);
    }, [aviso]);

    function mostrar(tipo, jogo) {
        setFalha('');
        abrir(tipo ? { tipo, jogo } : null);
    }

    function validarTitulo(dados, id) {
        if (!dados.titulo.trim() || !dados.plataforma.trim() || !dados.categoria.trim()) {
            throw new Error('Preencha o título, a plataforma e a categoria.');
        }
        const repetido = jogos.some(j => j.id !== id && normalizar(j.titulo) === normalizar(dados.titulo));
        if (repetido) throw new Error('Esse título já existe no catálogo.');
    }

    async function executar(tipo, dados, jogo) {
        const id = jogo?.id;
        switch (tipo) {
            case 'novo': {
                validarTitulo(dados);
                await api.criar(dados);
                return 'Jogo cadastrado no catálogo.';
            }
            case 'editar':
                validarTitulo(dados, id);
                await api.editar(id, { ...dados, capa_url: dados.capa_url.trim() || null });
                return 'Jogo atualizado.';
            case 'excluir':
                await api.excluir(id);
                return 'Jogo excluído do catálogo.';
            case 'perfil':
            case 'cadastro': {
                const perfil = tipo === 'perfil' ? await api.usuario(dados.id) : await api.cadastrar(dados);
                localStorage.setItem('playdeck.perfil', perfil.id);
                return perfil.nome + ' • Perfil ' + perfil.id + ' selecionado.';
            }
            case 'sair':
                localStorage.removeItem('playdeck.perfil');
                return 'Perfil desmarcado neste dispositivo.';
            case 'adicionar':
                await api.adicionar(usuario.id, id);
                return jogo.titulo + ' entrou na sua biblioteca.';
            case 'progresso':
                await api.atualizar(usuario.id, id, {
                    status: dados.status,
                    nota: dados.nota === '' ? null : Number(dados.nota),
                });
                return 'Progresso atualizado.';
            case 'remover':
                await api.remover(usuario.id, id);
                return 'Jogo removido da sua biblioteca.';
        }
    }

    async function enviar(tipo, dados = {}, jogo = modal?.jogo) {
        if (salvando) return;
        if (tipo === 'adicionar' && !usuario) return mostrar('perfil', jogo);
        salvar(true);
        setFalha('');
        try {
            const mensagem = await executar(tipo, dados, jogo);
            const continuar = jogo && ['perfil', 'cadastro'].includes(tipo);
            mostrar(null);
            await atualizar();
            avisar(mensagem);
            if (continuar) mostrar('detalhes', jogo);
        } catch (e) {
            if (modal) setFalha(e.message);
            else avisar('Erro: ' + e.message);
        } finally {
            salvar(false);
        }
    }

    const catalogo = jogos.map(jogo => ({ ...jogo, wiki: extras.get(jogo.titulo) }));
    return { jogos: catalogo, usuario, modal, mostrar, enviar, carregando, salvando, falha, erro, aviso, atualizar };
}
