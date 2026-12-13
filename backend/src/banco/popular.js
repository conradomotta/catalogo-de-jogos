import db from './conexao.js';

const jogos = [
    { titulo: 'Hades', categoria: 'Acao', plataforma: 'PC' },
    { titulo: 'Celeste', categoria: 'Plataforma', plataforma: 'PC' },
    { titulo: 'Stardew Valley', categoria: 'Simulacao', plataforma: 'PC' },
];

try {
    const inserir = db.prepare ('INSERT INTO jogos (titulo, categoria, plataforma, criado_em) VALUES (?, ?, ?, ?) ON CONFLICT(titulo) DO NOTHING');

    for (const jogo of jogos)
 {
    inserir.run(jogo.titulo, jogo.categoria, jogo.plataforma, new Date().toISOString());
 }

 console.log('Jogos de exemplo disponíveis no catálogo.');
} finally {
    db.close();
}