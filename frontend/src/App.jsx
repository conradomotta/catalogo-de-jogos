import { useState } from 'react';
import { AlertCircle, CheckCircle2, LoaderCircle, LibraryBig } from 'lucide-react';
import { usePlaydeck } from './hooks/usePlaydeck';
import Cabecalho from './components/Cabecalho';
import Destaque from './components/Destaque';
import Colecao from './pages/Colecao';
import Modal from './components/Modal';

export default function App() {
    const app = usePlaydeck();
    const [biblioteca, mudar] = useState(() => localStorage.getItem('playdeck.tela') === 'biblioteca');
    const [busca, pesquisar] = useState('');
    const { jogos, usuario, mostrar, enviar, salvando, carregando, erro, aviso, atualizar } = app;

    function navegar(pagina) {
        mudar(pagina);
        localStorage.setItem('playdeck.tela', pagina ? 'biblioteca' : 'catalogo');
        pesquisar('');
        window.scrollTo(0, 0);
    }

    function conteudo() {
        if (carregando && !salvando) return <section className="vazio" role="status">
            <LoaderCircle className="giro" />Carregando jogos…
        </section>;
        if (erro) return <section className="vazio" role="alert">
            <AlertCircle /><h2>{erro}</h2>
            <button className="primario" onClick={atualizar}>Tentar novamente</button>
            {localStorage.getItem('playdeck.perfil') &&
                <button onClick={() => enviar('sair')}>Voltar sem perfil</button>}
        </section>;
        if (biblioteca && !usuario) return <section className="vazio">
            <LibraryBig /><h2>Minha biblioteca</h2>
            <p>Escolha um perfil para guardar jogos, registrar notas e acompanhar seu progresso.</p>
            <button className="primario" onClick={() => mostrar('perfil')}>Selecionar perfil</button>
        </section>;
        return <>
            {!biblioteca && !busca && <Destaque {...app} />}
            <Colecao key={String(biblioteca)} {...app} biblioteca={biblioteca} busca={busca}
                limparBusca={() => pesquisar('')} catalogo={() => navegar(false)} />
        </>;
    }

    return <>
        <Cabecalho {...{ usuario, mostrar, biblioteca, navegar, busca, pesquisar }} />
        <main className="limite" aria-busy={carregando} inert={salvando}>{conteudo()}</main>
        {app.modal && <Modal key={app.modal.tipo} {...app} />}
        {aviso && !app.modal && <div role="status" className="aviso">
            {aviso.startsWith('Erro:') ? <AlertCircle /> : <CheckCircle2 />}{aviso}
        </div>}
    </>;
}
