export const estados = {
    quero_jogar: 'Quero jogar',
    jogando: 'Jogando',
    concluido: 'Concluído',
};

export function normalizar(texto) {
    return texto.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function categoria(nome) {
    const nomes = { Acao: 'Ação', Simulacao: 'Simulação', Estrategia: 'Estratégia' };
    return Object.hasOwn(nomes, nome) ? nomes[nome] : nome;
}

export const destaques = [
    ['celeste', 'Ajude Madeline a superar seus medos na escalada até o topo da montanha Celeste.'],
    ['hades', 'Desafie o deus dos mortos e lute para escapar do submundo da mitologia grega.'],
    ['hollow knight', 'Explore um reino subterrâneo de insetos, ruínas antigas e segredos esquecidos.'],
    ['stardew valley', 'Cuide da fazenda que herdou e comece uma nova vida no vale.'],
    ['portal 2', 'Atravesse portais e desvende as câmaras de teste da Aperture Science.'],
    ['resident evil 4', 'Acompanhe Leon em uma missão de resgate em um vilarejo isolado.'],
];

const descricoes = new Map([
    ...destaques,
    ['cyberpunk 2077', 'Percorra as ruas de Night City como V e descubra como sobreviver a um implante que ameaça apagar sua mente.'],
    ["baldur's gate 3", 'Reúna seu grupo e busque uma cura antes que um parasita transforme vocês em devoradores de mentes.'],
    ['red dead redemption 2', 'Cavalgue com Arthur Morgan e decida até onde vai sua lealdade à gangue no fim do Velho Oeste.'],
    ['elden ring', 'Explore as Terras Intermédias e enfrente semideuses para reunir os fragmentos do Anel Prístino.'],
    ['the witcher 3', 'Siga as pistas de Ciri e cace monstros como Geralt de Rívia em um continente devastado pela guerra.'],
    ['god of war', 'Acompanhe Kratos e Atreus pelos reinos nórdicos para cumprir o último desejo da mãe do garoto.'],
    ['grand theft auto v', 'Alterne entre Michael, Franklin e Trevor para planejar e executar grandes assaltos em Los Santos.'],
    ['forza horizon 5', 'Escolha seu carro e dispute corridas pelas praias, selvas e estradas de montanha do México.'],
    ['minecraft', 'Extraia recursos, construa seu primeiro abrigo e prepare-se para as criaturas que surgem à noite.'],
    ['terraria', 'Escave túneis em busca de tesouros e forje equipamentos para enfrentar chefes gigantes em um mundo 2D.'],
    ['path of exile 2', 'Combine gemas de habilidade e enfrente hordas de monstros para conter a corrupção em Wraeclast.'],
    ['sea of thieves', 'Reúna sua tripulação, decifre mapas do tesouro e defenda seu navio de piratas rivais.'],
    ['pokealliance', 'Treine seus Pokémon e junte-se a outros treinadores para enfrentar chefes poderosos.'],
    ['the last of us part i', 'Proteja Ellie na jornada de Joel por cidades americanas tomadas por infectados.'],
]);

export function descricao(jogo) {
    return descricoes.get(normalizar(jogo.titulo));
}
