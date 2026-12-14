import { useEffect, useRef } from 'react';
import { BookmarkMinus, LibraryBig, Pencil, Trash2, X, Plus, LogOut, Star } from 'lucide-react';
import { categoria, descricao, estados } from '../jogos';
import { CadastroForm, JogoForm, ProgressoForm } from './Formularios';
import Capa from './Capa';

const titulos = {
    perfil: 'Selecionar perfil', cadastro: 'Criar perfil', editar: 'Editar jogo',
    novo: 'Novo jogo', excluir: 'Excluir do catálogo?', remover: 'Remover da biblioteca?',
    progresso: 'Meu progresso',
};
const acoes = {
    perfil: 'Usar perfil', cadastro: 'Criar e selecionar', editar: 'Salvar alterações',
    novo: 'Cadastrar jogo', remover: 'Remover da biblioteca', excluir: 'Excluir do catálogo',
    progresso: 'Salvar progresso',
};

function Sinopse({ jogo }) {
    const local = descricao(jogo);
    if (local) return <p>{local}</p>;
    const { wiki } = jogo;
    if (wiki === undefined) return <p role="status">Buscando informações do jogo…</p>;
    if (!wiki) return <p>Não encontramos uma descrição para este título.</p>;
    if (wiki.erro) return <p>Não foi possível consultar a Wikipédia agora.</p>;
    return <p>{wiki.resumo} <small>
        <a href={wiki.fonte} target="_blank" rel="noreferrer">Wikipédia</a>
        {' · '}<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br"
            target="_blank" rel="noreferrer">CC BY-SA 4.0 (trecho)</a>
    </small></p>;
}

export default function Modal({ modal, usuario, jogos, mostrar, enviar, falha, salvando }) {
    const dialogo = useRef(null);
    const { tipo } = modal;
    const jogo = jogos.find(item => item.id === modal.jogo?.id) || modal.jogo;
    const confirma = tipo === 'excluir' || tipo === 'remover';
    const detalhes = tipo === 'detalhes' || tipo === 'opcoes';
    const fechar = () => !salvando && mostrar(null);
    const mudar = novo => mostrar(novo, jogo);

    useEffect(() => {
        const elemento = dialogo.current;
        elemento.showModal();
        return () => elemento.close();
    }, []);

    function submeter(e) {
        e.preventDefault();
        enviar(tipo, Object.fromEntries(new FormData(e.currentTarget)));
    }

    return <dialog ref={dialogo} aria-labelledby="titulo-modal"
        onCancel={e => { e.preventDefault(); fechar(); }}
        onClick={e => { if (e.target === dialogo.current) fechar(); }}>
        <div className="painel">
            <button className="fechar" aria-label="Fechar" onClick={fechar}><X /></button>
            {tipo === 'detalhes' && <div className="quadro"><Capa jogo={jogo} /></div>}
            <h2 id="titulo-modal">{titulos[tipo] || jogo?.titulo}</h2>
            <form onSubmit={submeter}>
                <fieldset disabled={salvando}>
                    {detalhes && <>
                        <p>{categoria(jogo.categoria)} · {jogo.plataforma} · ID {jogo.id}</p>
                        {tipo === 'detalhes' && <Sinopse jogo={jogo} />}
                        {jogo.vinculo ? <>
                            <button type="button" className="primario" onClick={() => mudar('progresso')}>
                                <Star />{estados[jogo.vinculo.status]} · {jogo.vinculo.nota ?? 'Sem nota'} <Pencil />
                            </button>
                            <button type="button" onClick={() => mudar('remover')}><BookmarkMinus />Remover da biblioteca</button>
                        </> : <button className="primario" type="button" onClick={() => enviar('adicionar')}>
                            <Plus />Adicionar à biblioteca
                        </button>}
                        <div className="dupla">
                            <button type="button" className="secundario" onClick={() => mudar('editar')}><Pencil />Editar jogo</button>
                            <button type="button" className="vermelho" onClick={() => mudar('excluir')}><Trash2 />Excluir jogo</button>
                        </div>
                    </>}
                    {tipo === 'perfil' && <>
                        {usuario && <p className="atual">Perfil atual: {usuario.nome} · ID {usuario.id}</p>}
                        <p>{jogo ? 'Selecione seu perfil para continuar com ' + jogo.titulo + '.' :
                            'Acesse sua biblioteca pelo número do perfil. Não é necessário usar uma senha.'}</p>
                        <label>ID do usuário<input required type="number" min="1" name="id" placeholder="Ex.: 1" autoFocus /></label>
                    </>}
                    {tipo === 'cadastro' && <CadastroForm />}
                    {(tipo === 'novo' || tipo === 'editar') && <JogoForm jogo={jogo} />}
                    {tipo === 'progresso' && <ProgressoForm jogo={jogo} />}
                    {confirma && <p>{tipo === 'excluir'
                        ? 'Excluir “' + jogo.titulo + '” do catálogo compartilhado? Esta ação é permanente. Jogos vinculados a uma biblioteca não podem ser excluídos.'
                        : 'Você perderá seu status e sua nota de “' + jogo.titulo + '”. O jogo continuará no catálogo.'}</p>}
                    {falha && <p className="falha" role="alert">{falha}</p>}
                    {!detalhes && <button className={confirma ? 'perigo' : 'primario'} type="submit">
                        {salvando ? 'Aguarde…' : acoes[tipo]}
                    </button>}
                    {confirma && <button type="button" onClick={fechar}>Cancelar</button>}
                    {tipo === 'perfil' && <>
                        <button type="button" className="secundario" onClick={() => mudar('cadastro')}><Plus />Criar perfil</button>
                        {usuario && <button type="button" onClick={() => enviar('sair')}><LogOut />Desmarcar perfil</button>}
                    </>}
                    {tipo === 'cadastro' && <button type="button" onClick={() => mudar('perfil')}><LibraryBig />Já tenho perfil</button>}
                </fieldset>
            </form>
        </div>
    </dialog>;
}
