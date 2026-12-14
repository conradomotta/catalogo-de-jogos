// O Vite encaminha /api ao Express em desenvolvimento e no preview.
async function requisicao(caminho, method = 'GET', dados) {
    let resposta;
    try {
        resposta = await fetch('/api' + caminho, {
            method,
            headers: dados ? { 'Content-Type': 'application/json' } : {},
            body: dados ? JSON.stringify(dados) : undefined,
            signal: AbortSignal.timeout(12000),
        });
    } catch {
        throw new Error('Sem conexão com a API. Verifique o servidor e tente novamente.');
    }
    if (resposta.status === 204) return;
    const corpo = await resposta.json().catch(() => null);
    if (!corpo) throw new Error('A API não respondeu. Confira se o backend está rodando.');
    if (!resposta.ok) {
        if (method === 'DELETE' && caminho.startsWith('/jogos/') && resposta.status === 500) {
            throw new Error('Não foi possível excluir. Verifique se o jogo ainda está em alguma biblioteca.');
        }
        throw new Error(corpo.mensagem || 'Erro ao processar a solicitação.');
    }
    return corpo;
}

const biblioteca = id => '/usuarios/' + id + '/jogos';

async function consultarArtigo(titulo, signal) {
    const pagina = encodeURIComponent(titulo.trim().replace(/\s+/g, '_'));
    const resposta = await fetch('https://pt.wikipedia.org/api/rest_v1/page/summary/' + pagina, {
        signal,
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
    });
    if (resposta.status === 404) return null;
    if (!resposta.ok) throw new Error('Wikipédia indisponível.');

    const artigo = await resposta.json();
    // Evita páginas de desambiguação e artigos sobre filmes ou pessoas de mesmo nome.
    const jogo = /\b(jogo eletrônico|jogo de vídeo|videogame|videojogo|video game|jogo de plataforma|RPG eletrônico)\b/i;
    const assunto = artigo.description || artigo.extract?.slice(0, 250);
    if (artigo.type !== 'standard' || !jogo.test(assunto)) return null;

    const texto = (artigo.extract || artigo.description).replace(/\s+([,.])/g, '$1');
    const frases = texto.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú])/u);
    const resumo = frases.find(frase => /^(A história|O enredo|O jogador|Os jogadores) /i.test(frase)) || frases[0];
    return {
        imagem: artigo.thumbnail?.source,
        resumo: resumo.length > 280 ? resumo.slice(0, 279).replace(/\s+\S*$/, '') + '…' : resumo,
        fonte: 'https://pt.wikipedia.org/wiki/' + pagina,
    };
}

async function buscarNaWikipedia(titulo, cancelamento) {
    const signal = AbortSignal.any([cancelamento, AbortSignal.timeout(6000)]);
    const artigo = await consultarArtigo(titulo, signal);
    if (artigo) return artigo;
    const capitalizado = titulo.toLowerCase().replace(/(^|\s)\p{L}/gu, letra => letra.toUpperCase());
    if (capitalizado !== titulo) {
        const alternativa = await consultarArtigo(capitalizado, signal);
        if (alternativa) return alternativa;
    }
    return consultarArtigo(titulo + ' (jogo eletrônico)', signal);
}

export const api = {
    buscarNaWikipedia,
    catalogo: () => requisicao('/jogos'),
    criar: dados => requisicao('/jogos', 'POST', dados),
    editar: (id, dados) => requisicao('/jogos/' + id, 'PUT', dados),
    excluir: id => requisicao('/jogos/' + id, 'DELETE'),
    cadastrar: dados => requisicao('/usuarios', 'POST', dados),
    usuario: id => requisicao('/usuarios/' + id),
    listar: id => requisicao(biblioteca(id)),
    adicionar: (id, jogo) => requisicao(biblioteca(id), 'POST', { jogo_id: jogo }),
    atualizar: (id, jogo, dados) => requisicao(biblioteca(id) + '/' + jogo, 'PUT', dados),
    remover: (id, jogo) => requisicao(biblioteca(id) + '/' + jogo, 'DELETE'),
};
