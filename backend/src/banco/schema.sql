CREATE TABLE IF NOT EXISTS jogos (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo      TEXT    NOT NULL    UNIQUE,
    genero      TEXT    NOT NULL,    
    plataforma  TEXT    NOT NULL,    
    nota        REAL,
    status      TEXT    NOT NULL DEFAULT 'quero_jogar',
    capa_url    TEXT,
    criado_em   TEXT    NOT NULL    
);

-- caso eu queira adicionar mais uma coluna posteriormente posso utilizar
-- ALTER TABLE jogos ADD COLUMN adquirir TEXT NOT NULL DEFAULT 'nao';