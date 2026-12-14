# Playdeck — Catálogo de Jogos

![Playdeck com os seis jogos do ambiente de desenvolvimento](frontend/docs/playdeck.jpg)

Projeto do módulo 1 da FPA Labs. O catálogo reúne os jogos disponíveis para todos os usuários. Cada usuário pode adicionar jogos à sua biblioteca pessoal e consultar sua coleção pelo ID, sem login.

## Como executar a API

Use Git, Node.js e npm. A versão testada foi o Node.js 24.16.0. O backend usa Express e o módulo nativo `node:sqlite`.

Para baixar o projeto pela primeira vez, execute os comandos abaixo.

```bash
git clone https://github.com/conradomotta/catalogo-de-jogos.git
cd catalogo-de-jogos
```

Na raiz do repositório, instale as dependências, carregue os jogos de exemplo e inicie o servidor.

```bash
cd backend
npm ci
npm run popular
npm run dev
```

O SQLite cria o arquivo `backend/src/banco/catalogo.db` na primeira execução. O comando `npm run popular` prepara 20 jogos de exemplo, incluindo PokeAlliance, Hades e Celeste. Pode ser repetido sem duplicar títulos nem sobrescrever edições.

Com o servidor em execução, abra [a lista de jogos](http://localhost:3000/jogos) ou execute em outro terminal:

```bash
curl -i http://localhost:3000/jogos
```

A resposta esperada é `200 OK` com uma lista de jogos em JSON.

## Como executar o Playdeck

Mantenha a API ligada. Em **outro terminal**, comece na raiz do repositório.

```bash
cd frontend
npm ci
npm run dev
```

Abra [localhost:5173](http://localhost:5173) ou o endereço exibido pelo Vite. Nas próximas execuções basta iniciar o backend e o frontend com `npm run dev` nas respectivas pastas. Use `npm run build` no frontend para gerar a versão de produção e `npm run preview` para testá-la com a API ligada.

Por padrão, o Vite encaminha `/api` para `http://localhost:3000`. Para usar outro servidor Express, copie `frontend/.env.example` para `frontend/.env`, ajuste `API_TARGET` e reinicie o Vite. Uma hospedagem estática do diretório `dist` também precisa encaminhar `/api` ao backend.

### Roteiro de teste

1. Clique no avatar e crie um perfil com dados fictícios de teste ou use o ID de um perfil já cadastrado. O projeto não tem autenticação. O navegador guarda apenas o ID selecionado.
2. Clique em **Novo jogo** e cadastre um título de teste. Use a busca para encontrá-lo. O menu de três pontos permite editar o jogo e informar uma URL de capa.
3. Use o marcador sobre a capa para adicionar o jogo à biblioteca. Abra **Minha biblioteca**, clique no status e salve uma nota entre 0 e 10 ou deixe o campo vazio para ficar sem nota.
4. Recarregue a página e consulte a biblioteca. Use o filtro de status para encontrar o jogo.
5. Em **Opções**, remova o jogo da biblioteca. Confirme que ele continua no catálogo. Exclua apenas o jogo de teste do catálogo quando ele não estiver em nenhuma biblioteca.

### Estrutura do frontend

| Local em `frontend/src` | Responsabilidade |
|---|---|
| `App.jsx` | Navegação, carregamento e mensagens |
| `pages/Colecao.jsx` | Busca, filtros e ordenação do catálogo e da biblioteca |
| `components/` | Cabeçalho, destaque, cartões, capas, janelas e formulários |
| `hooks/usePlaydeck.js` | Perfil selecionado, estado dos jogos e operações da interface |
| `services/api.js` | Requisições HTTP e tratamento das respostas, inclusive 204 sem corpo |
| `styles/` | Aparência e adaptação para telas menores |

As ilustrações locais foram geradas para o projeto. A captura mostra o banco de desenvolvimento com seis jogos. Um banco novo recebe 20 jogos de exemplo com `npm run popular`. Os ícones são da biblioteca Lucide.

Para jogos sem descrição local, o navegador consulta a [Wikipédia em português](https://pt.wikipedia.org/) pelo título. A imagem do artigo e um trecho do texto aparecem quando disponíveis. A URL informada em **Editar jogo** tem prioridade. Sem conexão com a Wikipédia ou sem imagem, o cartão mantém o ícone padrão se não houver outra capa. Os resultados ficam em memória até a página ser recarregada e não alteram o SQLite.

## Rotas disponíveis

| Método | Caminho | Operação | Sucesso |
|---|---|---|---|
| GET | `/jogos` | Listar o catálogo | 200 |
| GET | `/jogos/:id` | Consultar um jogo | 200 |
| POST | `/jogos` | Cadastrar um jogo | 201 |
| PUT | `/jogos/:id` | Atualizar um jogo do catálogo | 204 |
| DELETE | `/jogos/:id` | Excluir um jogo do catálogo | 204 |
| POST | `/usuarios` | Cadastrar um usuário | 201 |
| GET | `/usuarios/:id` | Consultar o ID e o nome do usuário | 200 |
| POST | `/usuarios/:id/jogos` | Adicionar um jogo à biblioteca | 201 |
| GET | `/usuarios/:id/jogos` | Listar a biblioteca do usuário | 200 |
| PUT | `/usuarios/:id/jogos/:jogoId` | Atualizar status e nota na biblioteca | 204 |
| DELETE | `/usuarios/:id/jogos/:jogoId` | Remover o jogo apenas da biblioteca do usuário | 204 |

Nas rotas de biblioteca, `:id` identifica o usuário. O corpo do POST informa o jogo, por exemplo `{"jogo_id": 1}`. Tentar adicionar o mesmo jogo duas vezes à mesma biblioteca retorna `409 Conflict`.

## Como testar no Bruno

1. Abra a coleção da pasta `bruno` e selecione o ambiente **Local**.
2. Execute **Cadastrar usuário** com dados de teste e copie o ID retornado para `usuarioId`.
3. Execute **Listar jogos** e copie um ID existente para `jogoId`. Os valores salvos no ambiente podem ser diferentes dos IDs do seu banco.
4. Execute **Adicionar jogo à biblioteca** e depois **Listar biblioteca do usuário**. O jogo deve aparecer com status `quero_jogar` e nota `null`.

Para testar edição e exclusão no catálogo, cadastre um jogo descartável e use o ID dele em `jogoId`. A exclusão do catálogo afeta o registro compartilhado.

## Organização do backend

As rotas direcionam as requisições aos controllers. Os services validam os dados e aplicam as regras de negócio. Os repositories executam as consultas SQL. O middleware `tratarErros` transforma os erros em respostas HTTP.

A tabela `usuarios_jogos` relaciona `usuarios` e `jogos`. Cada vínculo tem ID próprio, status e nota. A restrição `UNIQUE (usuario_id, jogo_id)` permite que pessoas diferentes tenham o mesmo jogo e impede duplicatas na mesma biblioteca.

## Atividades

- [x] Criar o repositório no GitHub e configurar o backend com Node.js, Express e SQLite
- [x] Cadastrar, listar, consultar, editar e excluir jogos do catálogo
- [x] Cadastrar usuários com validação de CPF e consultar por ID
- [x] Adicionar jogos à biblioteca e listar os vínculos de cada usuário
- [x] Preparar dados de exemplo e requisições no Bruno
- [x] Atualizar status e nota pela API
- [x] Remover um vínculo sem excluir o jogo do catálogo
- [x] Criar a interface com React e Vite e integrá-la à API
- [ ] Testar a instalação completa a partir de um clone novo
