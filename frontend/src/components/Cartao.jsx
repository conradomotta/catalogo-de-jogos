import { Bookmark, BookmarkCheck, Ellipsis, Star, Monitor, Gamepad2 } from 'lucide-react';
import { categoria, estados } from '../jogos';
import Capa from './Capa';

export default function Cartao({ jogo, biblioteca, mostrar, enviar, salvando }) {
    const { titulo, plataforma, vinculo } = jogo;
    const Icone = plataforma.toUpperCase() === 'PC' ? Monitor : Gamepad2;
    const acao = vinculo ? 'Editar progresso de ' : 'Adicionar à biblioteca: ';
    return <article className="cartao">
        <button className="abrir" aria-label={'Ver detalhes de ' + titulo} onClick={() => mostrar('detalhes', jogo)}>
            <span className="quadro"><Capa jogo={jogo} /></span>
            <span className="dados">
                <strong>{titulo}</strong>
                <span className="meta"><Icone />{plataforma}<i />{categoria(jogo.categoria)}</span>
            </span>
        </button>
        {!biblioteca && <button className={'marcar' + (vinculo ? ' marcado' : '')}
            disabled={salvando} aria-label={acao + titulo} title={acao + titulo}
            onClick={() => vinculo ? mostrar('progresso', jogo) : enviar('adicionar', {}, jogo)}>
            {vinculo ? <BookmarkCheck /> : <Bookmark />}
        </button>}
        <button className="opcoes" aria-label={'Opções de ' + titulo} title="Opções" onClick={() => mostrar('opcoes', jogo)}>
            <Ellipsis size={22} />
        </button>
        {biblioteca && <button className="placar" onClick={() => mostrar('progresso', jogo)}>
            <span className={vinculo.status}>{estados[vinculo.status]}</span>
            <span><Star />{vinculo.nota ?? 'Avaliar'}</span>
        </button>}
    </article>;
}
