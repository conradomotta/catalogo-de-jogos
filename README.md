# Catálogo de Jogos (Estilo Steam)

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

O SQLite cria o arquivo `backend/src/banco/catalogo.db` na primeira execução. O comando `npm run popular` adiciona Hades, Celeste e Stardew Valley. Pode ser repetido sem duplicar títulos nem sobrescrever edições.

Com o servidor em execução, abra [a lista de jogos](http://localhost:3000/jogos) ou execute em outro terminal:

```bash
curl -i http://localhost:3000/jogos
```

A resposta esperada é `200 OK` com uma lista de jogos em JSON.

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
- [ ] Criar a interface com React e Vite e integrá-la à API
- [ ] Testar a instalação completa a partir de um clone novo
