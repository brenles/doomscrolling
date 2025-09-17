// ===== SISTEMA DE UPGRADES =====
class UpgradeSystem {
    constructor() {
        this.upgrades = {
            autoLikeMemes: {
                name: 'Auto-like Memes',
                description: 'Curtir memes automaticamente',
                cost: 50,
                icon: '🤖',
                purchased: false
            },
            fakeNewsProtection: {
                name: 'Fake News Protection',
                description: 'Evita penalidades de fake news',
                cost: 100,
                icon: '🛡️',
                purchased: false
            },
            engagementBoost: {
                name: 'Engagement Boost',
                description: 'Aumenta ganho de engajamento',
                cost: 75,
                icon: '⚡',
                purchased: false
            },
            autoComment: {
                name: 'Auto-comment',
                description: 'Comentar automaticamente',
                cost: 150,
                icon: '💬',
                purchased: false
            }
        };
        
        this.initializeUpgradeButtons();
    }
    
    // Inicializa os botões de upgrade
    initializeUpgradeButtons() {
        Object.keys(this.upgrades).forEach(upgradeKey => {
            const button = document.getElementById(upgradeKey);
            if (button) {
                button.addEventListener('click', () => this.buyUpgrade(upgradeKey));
            }
        });
        
        // Botão de reiniciar
        const restartButton = document.getElementById('restartButton');
        if (restartButton) {
            restartButton.addEventListener('click', () => {
                gameState.interactionSystem.restartGame();
            });
        }
    }
    
    // Compra um upgrade
    buyUpgrade(upgradeKey) {
        const upgrade = this.upgrades[upgradeKey];
        
        if (!upgrade || upgrade.purchased) return;
        
        if (gameState.points >= upgrade.cost) {
            // Deduzir pontos
            gameState.points -= upgrade.cost;
            
            // Marcar como comprado
            upgrade.purchased = true;
            gameState.upgrades[upgradeKey] = true;
            
            // Aplicar efeitos do upgrade
            this.applyUpgradeEffects(upgradeKey);
            
            // Tocar som
            gameState.soundSystem.playUpgrade();
            
            // Atualizar UI
            this.updateUpgradeButtons();
            gameState.interactionSystem.updateUI();
            
            console.log(`✅ Upgrade comprado: ${upgrade.name}`);
        } else {
            // Som de erro
            gameState.soundSystem.playError();
            console.log(`❌ Pontos insuficientes para ${upgrade.name}`);
        }
    }
    
    // Aplica os efeitos de um upgrade
    applyUpgradeEffects(upgradeKey) {
        switch (upgradeKey) {
            case 'autoLikeMemes':
                // Efeito já aplicado no sistema de interação
                break;
            case 'fakeNewsProtection':
                // Modifica o cálculo de pontos para fake news
                this.modifyFakeNewsPenalties();
                break;
            case 'engagementBoost':
                // Aumenta o ganho de engajamento
                this.boostEngagementGain();
                break;
            case 'autoComment':
                // Efeito já aplicado no sistema de interação
                break;
        }
    }
    
    // Modifica as penalidades de fake news
    modifyFakeNewsPenalties() {
        // Remove penalidades de fake news
        POST_TYPES.FAKE_NEWS.penalty = {};
        console.log('🛡️ Fake News Protection ativada!');
    }
    
    // Aumenta o ganho de engajamento
    boostEngagementGain() {
        // Multiplica o ganho de engajamento por 1.5
        Object.keys(CONFIG.ENGAGEMENT_GAIN).forEach(key => {
            CONFIG.ENGAGEMENT_GAIN[key] *= 1.5;
        });
        console.log('⚡ Engagement Boost ativado!');
    }
    
    // Atualiza os botões de upgrade
    updateUpgradeButtons() {
        Object.keys(this.upgrades).forEach(upgradeKey => {
            const upgrade = this.upgrades[upgradeKey];
            const button = document.getElementById(upgradeKey);
            
            if (button) {
                if (upgrade.purchased) {
                    button.disabled = true;
                    button.innerHTML = `
                        <div class="upgrade-icon">✅</div>
                        <div class="upgrade-text">
                            <div class="upgrade-name">${upgrade.name}</div>
                            <div class="upgrade-cost">Comprado</div>
                        </div>
                    `;
                    button.classList.add('purchased');
                } else {
                    const canAfford = gameState.points >= upgrade.cost;
                    button.disabled = !canAfford;
                    button.innerHTML = `
                        <div class="upgrade-icon">${upgrade.icon}</div>
                        <div class="upgrade-text">
                            <div class="upgrade-name">${upgrade.name}</div>
                            <div class="upgrade-cost">${upgrade.cost} pontos</div>
                        </div>
                    `;
                    
                    if (!canAfford) {
                        button.classList.add('insufficient-funds');
                    } else {
                        button.classList.remove('insufficient-funds');
                    }
                }
            }
        });
    }
    
    // Verifica se um upgrade pode ser comprado
    canAffordUpgrade(upgradeKey) {
        const upgrade = this.upgrades[upgradeKey];
        return upgrade && !upgrade.purchased && gameState.points >= upgrade.cost;
    }
    
    // Retorna estatísticas dos upgrades
    getUpgradeStats() {
        const total = Object.keys(this.upgrades).length;
        const purchased = Object.values(this.upgrades).filter(upgrade => upgrade.purchased).length;
        const available = Object.keys(this.upgrades).filter(key => this.canAffordUpgrade(key)).length;
        
        return {
            total,
            purchased,
            available,
            percentage: Math.round((purchased / total) * 100)
        };
    }
    
    // Reseta todos os upgrades (para reiniciar o jogo)
    resetAllUpgrades() {
        Object.keys(this.upgrades).forEach(upgradeKey => {
            this.upgrades[upgradeKey].purchased = false;
        });
        
        // Restaurar configurações originais
        this.restoreOriginalConfigs();
    }
    
    // Restaura configurações originais
    restoreOriginalConfigs() {
        // Restaurar penalidades de fake news
        POST_TYPES.FAKE_NEWS.penalty = { share: -1, like: -0.5 };
        
        // Restaurar ganho de engajamento original
        CONFIG.ENGAGEMENT_GAIN = {
            LIKE: 0.1,
            COMMENT: 0.2,
            SHARE: 0.3,
            POST: 0.5
        };
    }
}
