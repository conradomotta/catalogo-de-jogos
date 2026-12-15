# Playdeck — Catálogo de Jogos

O Playdeck permite cadastrar, consultar, editar e excluir jogos em um catálogo compartilhado. Cada usuário pode montar sua biblioteca, acompanhar o progresso dos jogos e dar notas de 0 a 10.

## Como executar o projeto

Instale o **Git** para baixar o projeto e o **Node.js** para executá-lo. A versão testada foi a **24.16.0**. O Node.js inclui o **npm**, que instala os pacotes usados pelo projeto.

Você vai usar dois terminais ao mesmo tempo. O primeiro mantém o servidor funcionando e o segundo inicia o site que você abre no navegador.

### 1. Baixe o projeto

Abra o terminal na pasta onde deseja salvar o projeto e execute um comando por vez.

```bash
git clone https://github.com/conradomotta/catalogo-de-jogos.git
cd catalogo-de-jogos
```

### 2. Inicie o servidor (backend)

Continue no mesmo terminal. O comando `npm ci` instala os pacotes, `npm run popular` cria o banco de dados e cadastra os jogos de exemplo, e `npm run dev` inicia o servidor.

```bash
cd backend
npm ci
npm run popular
npm run dev
```

Abra [http://localhost:3000/jogos](http://localhost:3000/jogos) no navegador. Se aparecer uma lista de jogos em texto (JSON), o servidor está funcionando. Essa é a resposta da API, a parte do servidor que fornece os dados ao site. **Deixe o primeiro terminal aberto.**

### 3. Inicie a interface do site (frontend)

Abra um **segundo terminal** na pasta `catalogo-de-jogos`, que contém as pastas `backend` e `frontend`. Se estiver usando o VS Code, abra a pasta do projeto e selecione **Terminal → Novo Terminal**.

```bash
cd frontend
npm ci
npm run dev
```

No segundo terminal, procure a linha `Local` e abra o endereço exibido nela no navegador. Geralmente, o endereço é [http://localhost:5173/](http://localhost:5173/). Mantenha os dois terminais abertos enquanto usa o site.

Para encerrar, pressione `Ctrl + C` em cada terminal. Para abrir o projeto novamente, execute apenas `npm run dev` nas pastas `backend` e `frontend`, cada uma em seu terminal.

## Como testar

1. Busque **Celeste** no catálogo e clique na capa para ver os detalhes. Feche a janela para voltar ao catálogo.
2. Em **Meu perfil → Criar perfil**, preencha o formulário com dados fictícios. No primeiro cadastro, você pode usar o CPF de teste `12345678909`. Clique em **Criar e selecionar** e anote o número do perfil (ID).
3. Clique no marcador no canto superior direito da capa de Celeste. Abra **Minha biblioteca** e clique em **Quero jogar** para mudar o status e dar uma nota.
4. Salve e atualize a página. Confira se Celeste continua na biblioteca com o status e a nota que você escolheu.

![Biblioteca do Playdeck com o progresso e as notas dos jogos](frontend/docs/biblioteca.jpg)

<details>
<summary>Ver o catálogo, os detalhes de um jogo e a versão para celular</summary>

![Catálogo de jogos com Celeste em destaque](frontend/docs/catalogo.jpg)

<img src="frontend/docs/detalhes.jpg" alt="Detalhes de Hades" width="65%">
<img src="frontend/docs/celular.jpg" alt="Catálogo no celular" width="30%">

</details>

## Rotas da API

Cada rota combina uma ação (método) e um caminho. Para consultar o jogo de ID 1, por exemplo, substitua `:id` por `1` em `/jogos/:id` e abra [http://localhost:3000/jogos/1](http://localhost:3000/jogos/1).

Nos caminhos que começam com `/usuarios`, `:id` identifica o usuário e `:jogoId` identifica o jogo. A coluna **Sucesso** mostra o código que o servidor devolve quando a operação dá certo.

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

<details>
<summary>Como testar a API pelo Bruno (opcional)</summary>

O Bruno permite enviar pedidos diretamente ao servidor. Para este teste, basta manter o backend da etapa 2 em execução.

1. Abra o Bruno, clique em **Open Collection** e selecione a pasta `bruno` do projeto. Ela contém as requisições prontas para testar.
2. Selecione o ambiente **Local**.
3. Abra **Listar jogos** e clique em **Send**. Você verá o código `200 OK` e a lista de jogos.

Para testar a biblioteca, cadastre um usuário e copie o ID recebido para `usuarioId` no ambiente **Local**. Em `jogoId`, informe o ID de um jogo da lista. Salve o ambiente e execute **Adicionar jogo à biblioteca**. Depois, confira o resultado em **Listar biblioteca do usuário**.

</details>

## Decisões técnicas

- **Interface com React.** O catálogo e a biblioteca usam os mesmos componentes de cartões e filtros. Assim, uma melhoria nos filtros aparece nas duas telas. O Vite inicia o site durante o desenvolvimento.
- **Servidor com Node.js e Express.** Separamos o código por responsabilidade. Os controladores recebem os pedidos do site e enviam as respostas. Os serviços verificam regras, como o limite de 10 pontos para uma nota. Os repositórios leem e gravam os dados no banco.
- **Banco de dados SQLite.** Os dados ficam no arquivo `backend/src/banco/catalogo.db`. A tabela `usuarios_jogos` registra o progresso de cada pessoa em cada jogo. Assim, você pode remover Celeste da sua biblioteca sem apagar o jogo do catálogo nem afetar a nota de outra pessoa.
- **Perfis sem login.** O `localStorage` é um espaço de armazenamento do navegador. O Playdeck usa esse espaço para lembrar o número do perfil e a última tela aberta. Qualquer pessoa com esse número pode acessar o perfil, por isso use apenas dados fictícios.
- **Capas e descrições.** Os jogos iniciais têm conteúdo local. Para os demais, o navegador consulta a Wikipédia pelo título em segundo plano. Se a consulta falhar, o catálogo continua funcionando.
