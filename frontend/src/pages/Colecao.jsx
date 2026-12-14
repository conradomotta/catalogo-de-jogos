import { useState } from 'react';
import { Plus, SlidersHorizontal, LibraryBig, SearchX, X } from 'lucide-react';
import { normalizar, categoria, estados } from '../jogos';
import Cartao from '../components/Cartao';

export default function Colecao({ jogos, biblioteca, busca, limparBusca, catalogo, mostrar, enviar, salvando }) {
    const [aberto, abrir] = useState(false);
    const [genero, filtrarGenero] = useState('');
    const [plataforma, filtrarPlataforma] = useState('');
    const [status, filtrarStatus] = useState('');
    const [ordem, ordenar] = useState('');
    const base = biblioteca ? jogos.filter(j => j.vinculo) : jogos;
    const filtros = [genero, plataforma, status, ordem].filter(Boolean).length;
    const opcoes = valores => [...new Set(valores)].sort().map(v => <option key={v}>{v}</option>);
    const lista = base.filter(j =>
        normalizar(j.titulo).includes(normalizar(busca)) &&
        (!genero || genero === categoria(j.categoria)) &&
        (!plataforma || plataforma === j.plataforma) &&
        (!status || status === j.vinculo?.status)
    );
    if (ordem === 'titulo') lista.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));
    if (ordem === 'recentes') lista.sort((a, b) => b.id - a.id);
    if (ordem === 'nota') lista.sort((a, b) => (b.vinculo.nota ?? -1) - (a.vinculo.nota ?? -1));

    function limpar() {
        filtrarGenero('');
        filtrarPlataforma('');
        filtrarStatus('');
        ordenar('');
    }

    return <section className="colecao">
        <div className="barra">
            <h2>{biblioteca ? 'Minha biblioteca' : 'Catálogo de jogos'} <small>{lista.length}</small></h2>
            <button className="secundario" aria-expanded={aberto} onClick={() => abrir(!aberto)}>
                <SlidersHorizontal />Filtros {filtros || ''}
            </button>
            <button className="primario" onClick={() => biblioteca ? catalogo() : mostrar('novo')}>
                <Plus />{biblioteca ? 'Explorar catálogo' : 'Novo jogo'}
            </button>
        </div>
        {biblioteca && <div className="abas">
            <button aria-pressed={!status} onClick={() => filtrarStatus('')}>Todos</button>
            {Object.entries(estados).map(([chave, nome]) =>
                <button key={chave} aria-pressed={status === chave} onClick={() => filtrarStatus(chave)}>{nome}</button>)}
        </div>}
        {aberto && <div className="filtros">
            <select aria-label="Categoria" value={genero} onChange={e => filtrarGenero(e.target.value)}>
                <option value="">Todas as categorias</option>{opcoes(base.map(j => categoria(j.categoria)))}
            </select>
            <select aria-label="Plataforma" value={plataforma} onChange={e => filtrarPlataforma(e.target.value)}>
                <option value="">Todas as plataformas</option>{opcoes(base.map(j => j.plataforma))}
            </select>
            <select aria-label="Ordenar por" value={ordem} onChange={e => ordenar(e.target.value)}>
                <option value="">Ordem padrão</option><option value="titulo">Título (A–Z)</option>
                <option value="recentes">Mais recentes</option>
                {biblioteca && <option value="nota">Maior nota</option>}
            </select>
            <button onClick={limpar}><X />Limpar filtros</button>
        </div>}
        <div className="grade">
            {lista.map(jogo => <Cartao key={jogo.id} {...{ jogo, biblioteca, mostrar, enviar, salvando }} />)}
        </div>
        {!lista.length && <div className="vazio">
            {base.length ? <SearchX /> : <LibraryBig />}
            <h3>{base.length ? 'Nenhum resultado' : biblioteca ? 'Sua biblioteca está vazia' : 'Catálogo vazio'}</h3>
            {busca || filtros ? <button onClick={() => { limpar(); limparBusca(); }}>Limpar busca e filtros</button>
                : <p>{biblioteca ? 'Use o marcador de um jogo no catálogo para adicioná-lo.' : 'Cadastre o primeiro jogo em “Novo jogo”.'}</p>}
        </div>}
    </section>;
}
