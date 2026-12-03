# Catálogo de Jogos (Estilo Steam) — Regras do projeto

## Objetivo

Construir o projeto final do Módulo 1 da FPA Labs e aprender a explicar as decisões técnicas. O catálogo permite cadastrar, listar, editar e remover jogos e acompanhar o backlog. Sempre que uma etapa, decisão técnica ou explicação precisar de uma referência, consulte primeiro os slides da aula pertinente e os documentos oficiais do projeto final em `progresso/materiais/`, incluindo os critérios de avaliação e o checklist de entrega. Consulte também o dossiê técnico em `progresso/Dossie-Projeto-Final-Steam.pdf` quando for relevante.

## Estrutura

- `AGENTS.md` na raiz orienta o Codex a ler este arquivo antes de trabalhar e consultar o registro ao retomar.
- `REGRAS.MD` na raiz guarda as instruções gerais.
- `progresso/PROGRESSO.md` é o registro principal do aprendizado. Guarde slides e documentos oficiais do projeto final em `progresso/materiais/` e vincule-os ao registro quando forem úteis.
- `backend/` guarda a API Node.js e o código de acesso ao SQLite.
- `frontend/` guarda a aplicação React com Vite quando chegar a etapa da interface.
- Preserve os arquivos e o trabalho existentes.

## Desenvolvimento e aprendizado

- Explique o motivo de cada arquivo e camada antes de escrever código. Use analogias simples e explique os blocos principais linha por linha. Trabalhe um arquivo ou camada por vez e aguarde a confirmação e o teste local do aluno antes de avançar.
- A API usa `/jogos`, ES Modules com `"type": "module"` e extensão `.js` nos imports relativos. Siga routes → controller → service → repository → SQLite. O service aplica regras de negócio e lança erros, sem acesso a `res.status()`.
- Use placeholders `?` para valores no SQL e use `PUT /jogos/:id` para atualizar todos os campos editáveis do jogo e preserve o `id`. Use `ErroDaAplicacao`, `ErroDeValidacao` e `ErroNaoEncontrado`, com middleware global de erro de quatro parâmetros. O script `npm run popular` deve usar jogos reais e ser idempotente.
- No React, use pelo menos três componentes próprios com menos de 150 linhas cada e estado imutável. Centralize as chamadas HTTP em `frontend/src/services/api.js`. Trate explicitamente carregamento, erro e sucesso.
- Configure `.gitignore` desde o início para `.env`, `*.db` e `node_modules/`. Versione os modelos `.env.example` sem segredos. Construa o README desde o início e faça commits pequenos e descritivos, com meta de pelo menos dez.

## Acompanhamento

- Ao retomar o trabalho, consulte `progresso/PROGRESSO.md` e o [caderno de estudos no Notion](https://app.notion.com/p/424c06481d7f80af8eebfe6072bd9af1?pvs=204).
- Atualize os dois registros ao concluir uma etapa significativa, estudar um assunto novo, tomar uma decisão técnica importante ou resolver um erro que valha revisitar.
- Registre a data, o que foi estudado ou implementado, o motivo da abordagem, como o resultado foi verificado e o próximo passo. Acrescente um exemplo curto, um comando ou uma referência ao código quando ajudar no aprendizado.
- Preserve as anotações, verifique se já existe uma entrada sobre o mesmo marco e diferencie implementação testada, estudo e pendências. Ao encerrar, informe o que registrou.
- Se o Notion estiver indisponível, salve no registro local, marque a sincronização como pendente e retome a atualização quando houver acesso, conferindo a página antes para evitar duplicatas.
