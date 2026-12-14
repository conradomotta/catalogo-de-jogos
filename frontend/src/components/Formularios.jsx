import { estados } from '../jogos';

export function JogoForm({ jogo }) {
    return <>
        <label>Título<input name="titulo" required autoFocus maxLength={100} defaultValue={jogo?.titulo} placeholder="Ex.: Outer Wilds" /></label>
        <div className="dupla">
            <label>Categoria<input name="categoria" required maxLength={50} defaultValue={jogo?.categoria} placeholder="Ex.: Aventura" /></label>
            <label>Plataforma<input name="plataforma" required maxLength={50} defaultValue={jogo?.plataforma} placeholder="Ex.: PC" /></label>
        </div>
        {jogo && <label>URL da capa (opcional)
            <input name="capa_url" type="url" pattern="https?://.+" placeholder="https://…" defaultValue={jogo.capa_url || ''} />
        </label>}
        <p>{jogo ? 'Deixe a URL em branco para usar a capa automática.' : 'Para jogos sem descrição local, o Playdeck consulta a Wikipédia pelo título. Você pode trocar a capa em Editar jogo.'}</p>
    </>;
}

export function ProgressoForm({ jogo }) {
    return <>
        <p>{jogo.titulo}</p>
        <label>Status<select name="status" defaultValue={jogo.vinculo.status}>
            {Object.entries(estados).map(([valor, nome]) => <option key={valor} value={valor}>{nome}</option>)}
        </select></label>
        <label>Nota de 0 a 10 (opcional)
            <input name="nota" type="number" step="any" min="0" max="10" placeholder="Sem nota" defaultValue={jogo.vinculo.nota ?? ''} />
        </label>
    </>;
}

export function CadastroForm() {
    return <>
        <label>Nome<input name="nome" required maxLength={80} autoComplete="name" /></label>
        <label>CPF<input name="cpf" required inputMode="numeric" placeholder="000.000.000-00" maxLength={14} /></label>
        <label>Data de nascimento<input name="dataNascimento" type="date" required max={new Date().toISOString().slice(0, 10)} /></label>
        <label>Gênero<select name="genero" required defaultValue="">
            <option value="" disabled>Selecione</option>
            <option>Feminino</option><option>Masculino</option><option>Outro</option><option>Prefiro não informar</option>
        </select></label>
        <p>Projeto acadêmico sem autenticação. Use dados de teste. O CPF precisa ter dígitos verificadores válidos.</p>
    </>;
}
