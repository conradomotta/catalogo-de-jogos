import db from './conexao.js';

const jogos = [
    { titulo: 'Hades', categoria: 'Ação', plataforma: 'PC' },
    { titulo: 'Resident Evil 4', categoria: 'Terror', plataforma: 'PC' },
    { titulo: 'Celeste', categoria: 'Plataforma', plataforma: 'PC' },
    { titulo: 'Hollow Knight', categoria: 'Aventura', plataforma: 'PC' },
    { titulo: 'Portal 2', categoria: 'Puzzle', plataforma: 'Xbox' },
    { titulo: 'Stardew Valley', categoria: 'Simulação', plataforma: 'PC' },
    { titulo: 'Cyberpunk 2077', categoria: 'RPG', plataforma: 'PC' },
    { titulo: "Baldur's Gate 3", categoria: 'RPG', plataforma: 'PC' },
    { titulo: 'Red Dead Redemption 2', categoria: 'Aventura', plataforma: 'Xbox' },
    { titulo: 'Elden Ring', categoria: 'RPG', plataforma: 'PlayStation' },
    { titulo: 'The Witcher 3', categoria: 'RPG', plataforma: 'PC' },
    { titulo: 'God of War', categoria: 'Ação', plataforma: 'PlayStation' },
    { titulo: 'Grand Theft Auto V', categoria: 'Ação', plataforma: 'PC' },
    { titulo: 'Forza Horizon 5', categoria: 'Corrida', plataforma: 'Xbox' },
    { titulo: 'Minecraft', categoria: 'Sobrevivência', plataforma: 'PC' },
    { titulo: 'Terraria', categoria: 'Sobrevivência', plataforma: 'PC' },
    { titulo: 'Path of Exile 2', categoria: 'RPG', plataforma: 'PC' },
    { titulo: 'Sea of Thieves', categoria: 'Aventura', plataforma: 'Xbox' },
    { titulo: 'PokeAlliance', categoria: 'MMORPG', plataforma: 'PC' },
    { titulo: 'The Last of Us Part I', categoria: 'Terror', plataforma: 'PlayStation' },
];

try {
    const inserir = db.prepare(`
        INSERT INTO jogos (titulo, categoria, plataforma, criado_em)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(titulo) DO NOTHING
    `);

    let adicionados = 0;
    db.exec('BEGIN');
    for (const jogo of jogos) {
        const resultado = inserir.run(jogo.titulo, jogo.categoria, jogo.plataforma, new Date().toISOString());
        adicionados += resultado.changes;
    }
    db.exec('COMMIT');

    console.log(`Jogos adicionados: ${adicionados}. Já existentes: ${jogos.length - adicionados}.`);
} catch (erro) {
    if (db.isTransaction) db.exec('ROLLBACK');
    throw erro;
} finally {
    db.close();
}
