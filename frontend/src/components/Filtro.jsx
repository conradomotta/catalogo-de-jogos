import { Children, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Filtro({ nome, valor, selecionar, children }) {
    const painel = useRef(null);
    const opcoes = Children.toArray(children).map(({ props }) => ({
        texto: props.children,
        chave: props.value ?? props.children,
    }));
    const atual = opcoes.find(item => item.chave === valor) ?? opcoes[0];

    function fechar() {
        painel.current.open = false;
        painel.current.querySelector('summary').focus();
    }

    return <>
        <select aria-label={nome} value={valor} onChange={e => selecionar(e.target.value)}>
            {children}
        </select>
        <details className="filtro-movel" name="filtros" ref={painel}
            onKeyDown={e => { if (e.key === 'Escape') fechar(); }}>
            <summary aria-label={nome + ': ' + atual.texto}>{atual.texto}<ChevronDown /></summary>
            <div role="group" aria-label={nome}>
                {opcoes.map(({ chave, texto }) =>
                    <button type="button" key={chave} aria-pressed={chave === valor}
                        onClick={() => { selecionar(chave); fechar(); }}>{texto}</button>)}
            </div>
        </details>
    </>;
}
