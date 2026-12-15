import { ChevronDown, LayoutGrid, LibraryBig, Search, X } from 'lucide-react';

export default function Cabecalho({ usuario, mostrar, biblioteca, navegar, busca, pesquisar }) {
    return <header>
        <div className="limite cabecalho">
            <button className="marca" onClick={() => navegar(false)}><img alt="" src="/marca.svg" />Playdeck</button>
            <nav aria-label="Principal">
                <button aria-current={!biblioteca ? 'page' : undefined} onClick={() => navegar(false)}>
                    <LayoutGrid />Catálogo
                </button>
                <button aria-current={biblioteca ? 'page' : undefined} onClick={() => navegar(true)}>
                    <LibraryBig />Minha biblioteca
                </button>
            </nav>
            <div className="busca">
                <Search />
                <input name="busca" aria-label="Buscar jogos" placeholder="Buscar jogos..." value={busca}
                    onChange={e => pesquisar(e.target.value)} onKeyDown={e => e.key === 'Escape' && pesquisar('')} />
                {busca && <button aria-label="Limpar busca" onClick={() => pesquisar('')}><X /></button>}
            </div>
            <button className="perfil" onClick={() => mostrar('perfil')} aria-label="Selecionar perfil">
                <span className="avatar" aria-hidden="true">
                    {usuario ? usuario.nome.slice(0, 1).toUpperCase() : <svg viewBox="0 0 13 12" fill="currentColor">
                        <path d="M3 1h1v2h5V1h1v2h1v2h1v5h-2V8H3v2H1V5h1V3h1z"/>
                        <path fill="#493182" d="M4 5h1v2H4zm4 0h1v2H8z"/>
                    </svg>}
                </span>
                <span>{usuario?.nome || 'Meu perfil'}</span><ChevronDown />
            </button>
        </div>
    </header>;
}
