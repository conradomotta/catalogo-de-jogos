import { useState } from 'react';
import { Gamepad2 } from 'lucide-react';
import { normalizar } from '../jogos';

// Cada linha corresponde a uma fileira de ilustrações no arquivo local.
const paineis = {
    'capas.png': [
        ['Hades', 'Resident Evil 4'],
        ['Celeste', 'Hollow Knight'],
        ['Portal 2', 'Stardew Valley'],
    ],
    'mundos.png': [
        ['Cyberpunk 2077', "Baldur's Gate 3"],
        ['Red Dead Redemption 2', 'Elden Ring'],
        ['The Witcher 3', 'God of War'],
    ],
    'aventuras.png': [
        ['Grand Theft Auto V', 'Forza Horizon 5'],
        ['Minecraft', 'Terraria'],
        ['Path of Exile 2', 'Sea of Thieves'],
    ],
    'jornadas.png': [
        ['PokeAlliance'],
        ['The Last of Us Part I'],
    ],
};

const artes = new Map();
for (const [arquivo, linhas] of Object.entries(paineis)) {
    linhas.forEach((linha, y) => {
        linha.forEach((titulo, x) => {
            const horizontal = linha.length === 1 ? 0 : x * 100 / (linha.length - 1);
            const vertical = y * 100 / (linhas.length - 1);
            artes.set(normalizar(titulo), {
                backgroundImage: `url('/${arquivo}')`,
                backgroundSize: `${linha.length * 100}% ${linhas.length * 100}%`,
                backgroundPosition: `${horizontal}% ${vertical}%`,
            });
        });
    });
}

export default function Capa({ jogo, destaque = false }) {
    const [quebrada, falhou] = useState('');
    const [falhaWiki, setFalhaWiki] = useState('');
    const nome = normalizar(jogo.titulo);
    const arte = artes.get(nome);
    const url = jogo.capa_url;
    if (url && /^https?:\/\//i.test(url) && quebrada !== url) {
        return <img className="capa" alt="" src={url} referrerPolicy="no-referrer" onError={() => falhou(url)} />;
    }
    if (destaque && nome === 'celeste') {
        return <img className="capa montanha" alt="" src="/montanha.png" />;
    }
    if (arte) return <span className="capa arte" style={arte} />;
    const imagem = jogo.wiki?.imagem;
    if (imagem && falhaWiki !== imagem && imagem !== url) {
        return <img className="capa wikipedia" alt="" src={imagem}
            referrerPolicy="no-referrer" onError={() => setFalhaWiki(imagem)} />;
    }
    return <span className="capa generica" style={{ '--tom': (jogo.id * 71 + 170) % 360 }}>
        <Gamepad2 size={80} strokeWidth={1.25} />
    </span>;
}
