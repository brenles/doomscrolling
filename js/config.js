// ===== CONFIGURAÇÕES GERAIS DO JOGO =====
const CONFIG = {
    // Configurações de tempo
    POST_DISPLAY_TIME: 8000, // 8 segundos por post
    SCROLL_SPEED: 0.5, // Velocidade do scroll automático (pixels por frame)
    ENGAGEMENT_DECAY_RATE: 0.0005, // Taxa de decaimento do engajamento por frame
    FOLLOWER_LOSS_THRESHOLD: 0.1, // Perde seguidores se engajamento < 0.1
    
    // Configurações de performance
    FPS: 60,
    MAX_POSTS_ON_SCREEN: 8, // Máximo de posts visíveis simultaneamente
    
    // Configurações de UI
    POST_WIDTH: 560, // Largura dos posts
    POST_SPACING: 15, // Espaçamento entre posts
    
    // Configurações de engajamento
    ENGAGEMENT_GAIN: {
        LIKE: 0.1,
        COMMENT: 0.2,
        SHARE: 0.3,
        POST: 0.5
    },
    
    // Configurações de pontos
    POINTS_BASE: 1,
    ENGAGEMENT_MULTIPLIER: 0.1 // Multiplicador baseado no engajamento
};

// ===== TIPOS DE POSTAGEM =====
const POST_TYPES = {
    MEME: { 
        name: 'Meme', 
        color: '#ff6b6b', 
        bgColor: '#2d1b1b',
        bonus: { share: 2, like: 1 },
        penalty: {}
    },
    NEWS: { 
        name: 'Notícia', 
        color: '#4ecdc4', 
        bgColor: '#1b2d2b',
        bonus: {},
        penalty: {}
    },
    FAKE_NEWS: { 
        name: 'Fake News', 
        color: '#ff9f43', 
        bgColor: '#2d241b',
        bonus: {},
        penalty: { share: -1, like: -0.5 }
    },
    PHOTO: { 
        name: 'Foto', 
        color: '#a8e6cf', 
        bgColor: '#1b2d24',
        bonus: { like: 1, comment: 1 },
        penalty: {}
    },
    RANT: { 
        name: 'Desabafo', 
        color: '#ffd93d', 
        bgColor: '#2d2a1b',
        bonus: { comment: 2, share: 1 },
        penalty: {}
    }
};

// ===== CONTEÚDOS DE POSTAGEM =====
const POST_CONTENTS = {
    MEME: [
        '"Quando você vê que é segunda-feira"',
        '"POV: Você tentando ser produtivo"',
        '"Eu quando vejo notificação do banco"',
        '"Minha cara quando alguém fala de política"',
        '"Quando você lembra que tem reunião às 8h"',
        '"Eu tentando explicar tecnologia para meus pais"'
    ],
    NEWS: [
        'Nova descoberta científica surpreende pesquisadores',
        'Política: Últimas atualizações do cenário nacional',
        'Economia: Mercado apresenta sinais de recuperação',
        'Tecnologia: Avanços em inteligência artificial',
        'Meio ambiente: Iniciativas sustentáveis ganham força',
        'Saúde: Pesquisas promissoras em medicina preventiva'
    ],
    FAKE_NEWS: [
        'CIENTISTAS DESCOBRIRAM ALGO QUE VAI MUDAR TUDO',
        'VOCÊ NÃO VAI ACREDITAR NO QUE ACONTECEU',
        'ELES NÃO QUEREM QUE VOCÊ SAIBA DISSO',
        'MÉDICO REVELA SEGREDO QUE A INDÚSTRIA ESCONDE',
        'GOVERNO TENTA ESCONDER VERDADE SOBRE...',
        'BREAKING: INFORMAÇÃO QUE VAI CHOCAR O MUNDO'
    ],
    PHOTO: [
        'Foto do meu café da manhã hoje ☕',
        'Selfie no espelho antes de sair',
        'Pôr do sol incrível que vi hoje',
        'Minha mesa de trabalho organizada',
        'Foto aleatória que tirei na rua',
        'Meu pet fazendo graça'
    ],
    RANT: [
        'Por que as pessoas fazem isso? Não consigo entender...',
        'Estou cansado de ver tanta desinformação por aí',
        'Ninguém me entende quando falo sobre tecnologia',
        'Por que é tão difícil ser produtivo às segundas?',
        'As pessoas não sabem mais conversar direito',
        'Estou perdendo a fé na humanidade aos poucos'
    ]
};

// ===== NOMES DE USUÁRIOS =====
const USERNAMES = [
    '@user123', '@social_butterfly', '@meme_lord', '@news_hunter',
    '@photo_queen', '@rant_master', '@scroll_king', '@like_machine',
    '@comment_guru', '@share_bot', '@post_pro', '@viral_vibes',
    '@trend_setter', '@influencer_wannabe', '@social_media_addict',
    '@doom_scroller', '@feed_reader', '@timeline_watcher', '@scroll_addict',
    '@social_butterfly_2', '@meme_enthusiast', '@news_junkie', '@photo_lover'
];

// ===== CORES DE AVATAR =====
const AVATAR_COLORS = [
    '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57',
    '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', '#ff9f43',
    '#10ac84', '#ee5a24', '#0984e3', '#6c5ce7', '#a29bfe',
    '#fd79a8', '#fdcb6e', '#e17055', '#00b894', '#e84393'
];
