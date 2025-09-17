// ===== SISTEMA DE INTERAÇÃO =====
class InteractionSystem {
    constructor() {
        this.soundSystem = new SoundSystem();
    }
    
    // Processa uma interação do jogador
    processInteraction(action, postId = null) {
        let points = 0;
        let engagementGain = 0;
        
        switch (action) {
            case 'like':
                points = this.calculatePoints('like', postId);
                engagementGain = CONFIG.ENGAGEMENT_GAIN.LIKE;
                this.soundSystem.playLike();
                break;
            case 'comment':
                points = this.calculatePoints('comment', postId);
                engagementGain = CONFIG.ENGAGEMENT_GAIN.COMMENT;
                this.soundSystem.playComment();
                break;
            case 'share':
                points = this.calculatePoints('share', postId);
                engagementGain = CONFIG.ENGAGEMENT_GAIN.SHARE;
                this.soundSystem.playShare();
                break;
            case 'post':
                points = this.calculatePoints('post');
                engagementGain = CONFIG.ENGAGEMENT_GAIN.POST;
                this.soundSystem.playPost();
                break;
            default:
                this.soundSystem.playClick();
                return;
        }
        
        // Atualiza o estado do jogo
        this.updateGameState(points, engagementGain);
        
        // Atualiza interações do post se aplicável
        if (postId !== null) {
            gameState.postSystem.updatePostInteractions(postId, action);
        }
        
        // Cria post do jogador se for ação de postar
        if (action === 'post') {
            gameState.postSystem.createPlayerPost();
        }
        
        // Atualiza UI
        this.updateUI();
        
        return { points, engagementGain };
    }
    
    // Calcula pontos baseado na ação e tipo de post
    calculatePoints(action, postId = null) {
        let basePoints = CONFIG.POINTS_BASE;
        
        // Se há um post específico, aplicar bônus/penalidades
        if (postId !== null) {
            const post = gameState.postSystem.getPostById(postId);
            if (post) {
                const typeData = post.typeData;
                
                // Aplicar bônus
                if (typeData.bonus && typeData.bonus[action]) {
                    basePoints += typeData.bonus[action];
                }
                
                // Aplicar penalidades
                if (typeData.penalty && typeData.penalty[action]) {
                    basePoints += typeData.penalty[action];
                }
            }
        }
        
        // Aplicar multiplicador de engajamento
        const engagementMultiplier = 1 + (gameState.engagement * CONFIG.ENGAGEMENT_MULTIPLIER);
        const finalPoints = Math.floor(basePoints * engagementMultiplier);
        
        return Math.max(1, finalPoints); // Mínimo de 1 ponto
    }
    
    // Atualiza o estado do jogo
    updateGameState(points, engagementGain) {
        gameState.points += points;
        gameState.engagement = Math.min(10, gameState.engagement + engagementGain);
        
        // Verificar se o engajamento está muito baixo
        if (gameState.engagement < CONFIG.FOLLOWER_LOSS_THRESHOLD) {
            gameState.followers = Math.max(0, gameState.followers - 0.1);
        }
    }
    
    // Atualiza a interface do usuário
    updateUI() {
        document.getElementById('followers').textContent = Math.floor(gameState.followers);
        document.getElementById('engagement').textContent = gameState.engagement.toFixed(1);
        document.getElementById('points').textContent = gameState.points;
        
        // Atualizar barra de engajamento
        const engagementFill = document.getElementById('engagementFill');
        const percentage = (gameState.engagement / 10) * 100;
        engagementFill.style.width = `${percentage}%`;
        
        // Mudar cor da barra baseada no engajamento
        if (gameState.engagement > 7) {
            engagementFill.style.background = 'linear-gradient(90deg, #4ecdc4, #45b7d1)';
        } else if (gameState.engagement > 4) {
            engagementFill.style.background = 'linear-gradient(90deg, #ffd93d, #ff9f43)';
        } else {
            engagementFill.style.background = 'linear-gradient(90deg, #ff6b6b, #ff9f43)';
        }
    }
    
    // Aplica ações automáticas baseadas nos upgrades
    applyAutoActions() {
        const visiblePosts = gameState.postSystem.getVisiblePosts();
        
        visiblePosts.forEach(post => {
            // Auto-like memes
            if (gameState.upgrades.autoLikeMemes && 
                post.type === 'MEME' && 
                !post.interactions.userLiked) {
                if (Math.random() < 0.02) { // 2% chance por frame
                    this.processInteraction('like', post.id);
                    gameState.autoActions.likes++;
                }
            }
            
            // Auto-comment
            if (gameState.upgrades.autoComment && 
                !post.interactions.userCommented) {
                if (Math.random() < 0.01) { // 1% chance por frame
                    this.processInteraction('comment', post.id);
                    gameState.autoActions.comments++;
                }
            }
        });
    }
    
    // Verifica se o jogo deve terminar
    checkGameOver() {
        if (gameState.followers <= 0) {
            gameState.gameRunning = false;
            this.showGameOverModal();
            return true;
        }
        return false;
    }
    
    // Mostra modal de game over
    showGameOverModal() {
        const modal = document.getElementById('gameOverModal');
        modal.classList.remove('hidden');
    }
    
    // Esconde modal de game over
    hideGameOverModal() {
        const modal = document.getElementById('gameOverModal');
        modal.classList.add('hidden');
    }
    
    // Reinicia o jogo
    restartGame() {
        gameState.followers = 100;
        gameState.engagement = 5;
        gameState.points = 0;
        gameState.gameRunning = true;
        gameState.upgrades = {
            autoLikeMemes: false,
            fakeNewsProtection: false,
            engagementBoost: false,
            autoComment: false
        };
        gameState.autoActions = {
            likes: 0,
            comments: 0
        };
        
        // Limpar posts e reiniciar sistemas
        gameState.postSystem.clearAllPosts();
        gameState.upgradeSystem.updateUpgradeButtons();
        this.hideGameOverModal();
        this.updateUI();
    }
}
