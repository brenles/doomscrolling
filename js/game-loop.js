// ===== SISTEMA DE GAME LOOP =====
class GameLoop {
    constructor() {
        this.isRunning = false;
        this.lastFrameTime = 0;
        this.frameCount = 0;
        this.fps = 0;
        this.lastFpsUpdate = 0;
    }
    
    // Inicializa o game loop
    initialize() {
        this.isRunning = true;
        this.lastFrameTime = performance.now();
        this.start();
    }
    
    // Inicia o loop principal
    start() {
        if (!this.isRunning) return;
        
        const currentTime = performance.now();
        const deltaTime = currentTime - this.lastFrameTime;
        this.lastFrameTime = currentTime;
        
        // Atualizar FPS
        this.updateFPS(currentTime);
        
        // Executar frame do jogo
        this.update(deltaTime);
        this.render();
        
        // Continuar loop
        requestAnimationFrame(() => this.start());
    }
    
    // Atualiza FPS
    updateFPS(currentTime) {
        this.frameCount++;
        
        if (currentTime - this.lastFpsUpdate >= 1000) {
            this.fps = Math.round((this.frameCount * 1000) / (currentTime - this.lastFpsUpdate));
            this.frameCount = 0;
            this.lastFpsUpdate = currentTime;
            
            // Log FPS no console (opcional)
            if (this.fps < 55) {
                console.warn(`⚠️ FPS baixo: ${this.fps}`);
            }
        }
    }
    
    // Atualiza a lógica do jogo
    update(deltaTime) {
        if (!gameState.gameRunning) return;
        
        // Atualizar decaimento do engajamento
        this.updateEngagementDecay(deltaTime);
        
        // Aplicar ações automáticas
        gameState.interactionSystem.applyAutoActions();
        
        // Verificar game over
        if (gameState.interactionSystem.checkGameOver()) {
            return;
        }
        
        // Atualizar estatísticas
        this.updateStats();
    }
    
    // Atualiza decaimento do engajamento
    updateEngagementDecay(deltaTime) {
        const decayAmount = CONFIG.ENGAGEMENT_DECAY_RATE * (deltaTime / 16.67);
        gameState.engagement = Math.max(0, gameState.engagement - decayAmount);
        
        // Atualizar UI
        gameState.interactionSystem.updateUI();
    }
    
    // Atualiza estatísticas do jogo
    updateStats() {
        // Atualizar estatísticas dos upgrades
        gameState.upgradeSystem.updateUpgradeButtons();
        
        // Log de debug (opcional)
        if (this.frameCount % 300 === 0) { // A cada 5 segundos
            this.logGameStats();
        }
    }
    
    // Log de estatísticas do jogo
    logGameStats() {
        const postStats = gameState.postSystem.getPostStats();
        const upgradeStats = gameState.upgradeSystem.getUpgradeStats();
        const userStats = gameState.userSystem.getUserStats();
        
        console.log('📊 Game Stats:', {
            followers: Math.floor(gameState.followers),
            engagement: gameState.engagement.toFixed(2),
            points: gameState.points,
            posts: postStats,
            upgrades: upgradeStats,
            users: userStats,
            fps: this.fps
        });
    }
    
    // Renderiza o jogo
    render() {
        if (!gameState.gameRunning) {
            gameState.renderSystem.renderGameOver();
            return;
        }
        
        // Renderizar timeline
        gameState.renderSystem.render();
    }
    
    // Para o game loop
    stop() {
        this.isRunning = false;
    }
    
    // Reinicia o game loop
    restart() {
        this.isRunning = true;
        this.lastFrameTime = performance.now();
        this.frameCount = 0;
        this.fps = 0;
        this.lastFpsUpdate = 0;
    }
    
    // Retorna estatísticas de performance
    getPerformanceStats() {
        return {
            fps: this.fps,
            frameCount: this.frameCount,
            isRunning: this.isRunning
        };
    }
}
