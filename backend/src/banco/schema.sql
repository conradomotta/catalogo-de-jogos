CREATE TABLE IF NOT EXISTS jogos (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo      TEXT    NOT NULL    UNIQUE,
    categoria   TEXT    NOT NULL,    
    plataforma  TEXT    NOT NULL,     
    capa_url    TEXT,
    criado_em   TEXT    NOT NULL    
);

CREATE TABLE IF NOT EXISTS usuarios (
    id                  INTEGER PRIMARY KEY AUTOINCREMENT,
    nome                TEXT NOT NULL,
    dataNascimento      TEXT NOT NULL,
    cpf                 TEXT NOT NULL UNIQUE,
    genero              TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS usuarios_jogos (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id  INTEGER NOT NULL REFERENCES usuarios(id),
    jogo_id     INTEGER NOT NULL REFERENCES jogos(id),
    status      TEXT    NOT NULL DEFAULT 'quero_jogar',
    nota        REAL,
    UNIQUE      (usuario_id, jogo_id)
);


-- caso eu queira adicionar mais uma coluna posteriormente posso utilizar
-- ALTER TABLE jogos ADD COLUMN adquirir TEXT NOT NULL DEFAULT 'nao'; OU EMIGRATION