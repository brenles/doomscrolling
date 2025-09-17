// ===== ARQUIVO PRINCIPAL DO JOGO =====
// Este arquivo inicializa e coordena todos os sistemas do jogo

// Estado global do jogo
let gameState = {
    // Estatísticas básicas
    followers: 100,
    engagement: 5,
    points: 0,
    gameRunning: true,
    
    // Upgrades
    upgrades: {
        autoLikeMemes: false,
        fakeNewsProtection: false,
        engagementBoost: false,
        autoComment: false
    },
    
    // Ações automáticas
    autoActions: {
        likes: 0,
        comments: 0
    },
    
    // Sistemas do jogo
    soundSystem: null,
    userSystem: null,
    postSystem: null,
    interactionSystem: null,
    upgradeSystem: null,
    renderSystem: null,
    gameLoop: null
};

// ===== INICIALIZAÇÃO DO JOGO =====
function initializeGame() {
    console.log('🎮 Inicializando DOOMSCROLLING...');
    
    try {
        // Inicializar sistemas
        gameState.soundSystem = new SoundSystem();
        gameState.userSystem = new UserSystem();
        gameState.postSystem = new PostSystem();
        gameState.interactionSystem = new InteractionSystem();
        gameState.upgradeSystem = new UpgradeSystem();
        gameState.renderSystem = new RenderSystem();
        gameState.gameLoop = new GameLoop();
        
        // Configurar sistemas
        gameState.renderSystem.initialize();
        
        // Inicializar game loop
        gameState.gameLoop.initialize();
        
        // Adicionar primeiros posts
        for (let i = 0; i < 3; i++) {
            gameState.postSystem.addPostToTimeline();
        }
        
        // Configurar event listeners globais
        setupGlobalEventListeners();
        
        console.log('✅ Jogo inicializado com sucesso!');
        console.log('🎯 Objetivo: Mantenha seus seguidores e engajamento altos!');
        console.log('💡 Dica: Clique nos botões para interagir com os posts!');
        
    } catch (error) {
        console.error('❌ Erro ao inicializar o jogo:', error);
        showErrorMessage('Erro ao inicializar o jogo. Recarregue a página.');
    }
}

// ===== CONFIGURAÇÃO DE EVENT LISTENERS GLOBAIS =====
function setupGlobalEventListeners() {
    // Prevenir scroll da página
    document.addEventListener('wheel', (e) => {
        e.preventDefault();
    }, { passive: false });
    
    // Prevenir scroll com teclas
    document.addEventListener('keydown', (e) => {
        if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space'].includes(e.key)) {
            e.preventDefault();
        }
    });
    
    // Atalhos de teclado
    document.addEventListener('keydown', (e) => {
        if (!gameState.gameRunning) return;
        
        switch (e.key) {
            case 'l':
            case 'L':
                // Auto-like em posts visíveis
                const visiblePosts = gameState.postSystem.getVisiblePosts();
                if (visiblePosts.length > 0) {
                    const randomPost = visiblePosts[Math.floor(Math.random() * visiblePosts.length)];
                    gameState.interactionSystem.processInteraction('like', randomPost.id);
                }
                break;
            case 'c':
            case 'C':
                // Auto-comment
                const visiblePosts2 = gameState.postSystem.getVisiblePosts();
                if (visiblePosts2.length > 0) {
                    const randomPost = visiblePosts2[Math.floor(Math.random() * visiblePosts2.length)];
                    gameState.interactionSystem.processInteraction('comment', randomPost.id);
                }
                break;
            case 's':
            case 'S':
                // Auto-share
                const visiblePosts3 = gameState.postSystem.getVisiblePosts();
                if (visiblePosts3.length > 0) {
                    const randomPost = visiblePosts3[Math.floor(Math.random() * visiblePosts3.length)];
                    gameState.interactionSystem.processInteraction('share', randomPost.id);
                }
                break;
            case 'p':
            case 'P':
                // Postar
                gameState.interactionSystem.processInteraction('post');
                break;
            case 'r':
            case 'R':
                // Reiniciar (se game over)
                if (!gameState.gameRunning) {
                    gameState.interactionSystem.restartGame();
                }
                break;
        }
    });
    
    // Redimensionamento da janela
    window.addEventListener('resize', () => {
        // Ajustar layout se necessário
        gameState.renderSystem.render();
    });
    
    // Visibilidade da página
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            // Pausar quando a aba não está visível
            console.log('⏸️ Jogo pausado (aba não visível)');
        } else {
            // Retomar quando a aba fica visível
            console.log('▶️ Jogo retomado');
        }
    });
}

// ===== FUNÇÕES UTILITÁRIAS =====
function showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #ff6b6b;
        color: white;
        padding: 20px;
        border-radius: 8px;
        z-index: 10000;
        font-family: monospace;
        text-align: center;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    `;
    errorDiv.textContent = message;
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
        if (document.body.contains(errorDiv)) {
            document.body.removeChild(errorDiv);
        }
    }, 5000);
}

function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4ecdc4;
        color: white;
        padding: 15px;
        border-radius: 6px;
        z-index: 10000;
        font-family: monospace;
        text-align: center;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        animation: slideInRight 0.3s ease;
    `;
    successDiv.textContent = message;
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        if (document.body.contains(successDiv)) {
            document.body.removeChild(successDiv);
        }
    }, 3000);
}

// ===== INICIALIZAÇÃO QUANDO A PÁGINA CARREGA =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('📄 DOM carregado, inicializando jogo...');
    initializeGame();
});

// ===== INICIALIZAÇÃO DE FALLBACK =====
window.addEventListener('load', () => {
    if (!gameState.gameRunning) {
        console.log('🔄 Fallback: Inicializando jogo após load completo...');
        initializeGame();
    }
});

// ===== EXPORTAR PARA DEBUG (OPCIONAL) =====
if (typeof window !== 'undefined') {
    window.gameState = gameState;
    window.showSuccessMessage = showSuccessMessage;
    window.showErrorMessage = showErrorMessage;
}
