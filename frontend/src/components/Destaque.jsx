import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Check, Sparkles, ArrowUpRight } from 'lucide-react';
import { descricao, destaques, normalizar } from '../jogos';
import Capa from './Capa';

export default function Destaque({ jogos, mostrar, enviar, salvando }) {
    const [indice, escolher] = useState(0);
    const lista = destaques.map(([nome]) => jogos.find(j => normalizar(j.titulo) === nome))
        .filter(Boolean).slice(0, 4);
    if (!lista.length) return null;
    const atual = indice % lista.length;
    const jogo = lista[atual];
    const mudar = passo => escolher((atual + passo + lista.length) % lista.length);

    return <section className="destaque" aria-label="Destaques do catálogo">
        <Capa jogo={jogo} destaque />
        <div className="chamada" aria-live="polite">
            <div className="selo"><Sparkles size={15} /> Em destaque</div>
            <h1>{jogo.titulo}</h1>
            <p>{descricao(jogo)}</p>
            <div className="linha">
                <button className="primario" onClick={() => mostrar('detalhes', jogo)}>Ver detalhes <ArrowUpRight /></button>
                <button className="vidro" aria-label={jogo.vinculo ? "Editar progresso" : "Adicionar à minha biblioteca"} disabled={salvando} onClick={() => jogo.vinculo
                    ? mostrar('progresso', jogo) : enviar('adicionar', {}, jogo)}>
                    {jogo.vinculo ? <><Check />Na biblioteca</> : <><Plus />Minha biblioteca</>}
                </button>
            </div>
        </div>
        {lista.length > 1 && <div className="paginacao">
            <button aria-label="Destaque anterior" onClick={() => mudar(-1)}><ChevronLeft /></button>
            {lista.map((item, i) => <button key={item.id} className="ponto" aria-label={'Destacar ' + item.titulo}
                aria-pressed={atual === i} onClick={() => escolher(i)} />)}
            <button aria-label="Próximo destaque" onClick={() => mudar(1)}><ChevronRight /></button>
        </div>}
    </section>;
}
