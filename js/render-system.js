// ===== SISTEMA DE RENDERIZAÇÃO =====
class RenderSystem {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.scrollOffset = 0;
        this.lastRenderTime = 0;
    }
    
    // Inicializa o sistema de renderização
    initialize() {
        this.timeline = document.getElementById('timeline');
        this.setupEventListeners();
    }
    
    // Configura event listeners para interações
    setupEventListeners() {
        // Clique em botões de ação
        this.timeline.addEventListener('click', (e) => {
            if (!gameState.gameRunning) return;
            
            const actionButton = e.target.closest('.action-button');
            if (actionButton) {
                const action = actionButton.dataset.action;
                const postId = parseInt(actionButton.dataset.postId);
                
                if (action && postId !== undefined) {
                    this.handleActionClick(action, postId, actionButton);
                }
            }
        });
        
        // Hover effects
        this.timeline.addEventListener('mouseover', (e) => {
            const actionButton = e.target.closest('.action-button');
            if (actionButton) {
                actionButton.style.transform = 'scale(1.05)';
            }
        });
        
        this.timeline.addEventListener('mouseout', (e) => {
            const actionButton = e.target.closest('.action-button');
            if (actionButton) {
                actionButton.style.transform = 'scale(1)';
            }
        });
    }
    
    // Processa clique em botão de ação
    handleActionClick(action, postId, buttonElement) {
        // Adicionar efeito visual
        buttonElement.style.transform = 'scale(0.95)';
        setTimeout(() => {
            buttonElement.style.transform = 'scale(1)';
        }, 100);
        
        // Processar interação
        const result = gameState.interactionSystem.processInteraction(action, postId);
        
        // Atualizar visual do botão
        this.updateButtonVisual(buttonElement, action, result);
    }
    
    // Atualiza visual do botão após interação
    updateButtonVisual(button, action, result) {
        button.classList.add('active');
        
        // Adicionar classe específica baseada na ação
        switch (action) {
            case 'like':
                button.classList.add('liked');
                break;
            case 'comment':
                button.classList.add('commented');
                break;
            case 'share':
                button.classList.add('shared');
                break;
            case 'post':
                button.classList.add('posted');
                break;
        }
        
        // Mostrar feedback de pontos
        this.showPointsFeedback(button, result.points);
    }
    
    // Mostra feedback visual de pontos ganhos
    showPointsFeedback(element, points) {
        const feedback = document.createElement('div');
        feedback.textContent = `+${points}`;
        feedback.style.cssText = `
            position: absolute;
            color: #4ecdc4;
            font-weight: bold;
            font-size: 12px;
            pointer-events: none;
            z-index: 1000;
            animation: pointsFloat 1s ease-out forwards;
        `;
        
        const rect = element.getBoundingClientRect();
        feedback.style.left = rect.left + 'px';
        feedback.style.top = (rect.top - 20) + 'px';
        
        document.body.appendChild(feedback);
        
        // Adicionar animação CSS
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pointsFloat {
                0% { opacity: 1; transform: translateY(0); }
                100% { opacity: 0; transform: translateY(-30px); }
            }
        `;
        document.head.appendChild(style);
        
        // Remover após animação
        setTimeout(() => {
            document.body.removeChild(feedback);
            document.head.removeChild(style);
        }, 1000);
    }
    
    // Renderiza a timeline
    render() {
        if (!gameState.gameRunning) return;
        
        const currentTime = Date.now();
        const deltaTime = currentTime - this.lastRenderTime;
        this.lastRenderTime = currentTime;
        
        // Atualizar scroll automático
        this.updateScroll(deltaTime);
        
        // Renderizar posts
        this.renderPosts();
        
        // Atualizar posições dos posts
        gameState.postSystem.updateScrollPositions(this.scrollOffset);
        
        // Remover posts que saíram da tela
        gameState.postSystem.removeOffscreenPosts();
    }
    
    // Atualiza o scroll automático
    updateScroll(deltaTime) {
        this.scrollOffset += CONFIG.SCROLL_SPEED * (deltaTime / 16.67); // Normalizar para 60 FPS
        
        // Aplicar scroll à timeline
        this.timeline.style.transform = `translateY(${-this.scrollOffset}px)`;
        
        // Adicionar novos posts quando necessário
        if (this.shouldAddNewPost()) {
            this.addNewPost();
        }
    }
    
    // Verifica se deve adicionar um novo post
    shouldAddNewPost() {
        const visiblePosts = gameState.postSystem.getVisiblePosts();
        return visiblePosts.length < CONFIG.MAX_POSTS_ON_SCREEN;
    }
    
    // Adiciona um novo post à timeline
    addNewPost() {
        const newPost = gameState.postSystem.addPostToTimeline();
        this.renderSinglePost(newPost);
    }
    
    // Renderiza todos os posts visíveis
    renderPosts() {
        const visiblePosts = gameState.postSystem.getVisiblePosts();
        
        // Limpar timeline
        this.timeline.innerHTML = '';
        
        // Renderizar cada post
        visiblePosts.forEach(post => {
            this.renderSinglePost(post);
        });
    }
    
    // Renderiza um post individual
    renderSinglePost(post) {
        const postElement = document.createElement('div');
        postElement.className = `post ${post.type.toLowerCase()}`;
        postElement.dataset.postId = post.id;
        
        // Header do post
        const header = document.createElement('div');
        header.className = 'post-header';
        
        // Avatar
        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        avatar.style.backgroundColor = post.user.avatarColor;
        avatar.textContent = post.user.initials;
        
        // Nome de usuário
        const username = document.createElement('div');
        username.className = 'username';
        username.textContent = post.user.username;
        
        // Tipo do post
        const postType = document.createElement('div');
        postType.className = 'post-type';
        postType.textContent = post.typeData.name;
        postType.style.backgroundColor = post.typeData.color;
        
        header.appendChild(avatar);
        header.appendChild(username);
        header.appendChild(postType);
        
        // Conteúdo do post
        const content = document.createElement('div');
        content.className = 'post-content';
        content.textContent = post.content;
        
        // Ações do post
        const actions = document.createElement('div');
        actions.className = 'post-actions';
        
        const actionButtons = [
            { action: 'like', icon: '👍', text: 'Curtir', count: post.interactions.likes },
            { action: 'comment', icon: '💬', text: 'Comentar', count: post.interactions.comments },
            { action: 'share', icon: '🔄', text: 'Compartilhar', count: post.interactions.shares },
            { action: 'post', icon: '📝', text: 'Postar', count: 0 }
        ];
        
        actionButtons.forEach(buttonData => {
            const button = document.createElement('button');
            button.className = 'action-button';
            button.dataset.action = buttonData.action;
            button.dataset.postId = post.id;
            
            const icon = document.createElement('span');
            icon.textContent = buttonData.icon;
            
            const text = document.createElement('span');
            text.textContent = buttonData.text;
            
            button.appendChild(icon);
            button.appendChild(text);
            
            // Adicionar contador se aplicável
            if (buttonData.count > 0) {
                const count = document.createElement('span');
                count.textContent = ` (${buttonData.count})`;
                count.style.color = '#666';
                button.appendChild(count);
            }
            
            // Aplicar estado visual baseado nas interações
            if (post.interactions[`user${buttonData.action.charAt(0).toUpperCase() + buttonData.action.slice(1)}`]) {
                button.classList.add(buttonData.action + 'd');
            }
            
            actions.appendChild(button);
        });
        
        // Montar o post
        postElement.appendChild(header);
        postElement.appendChild(content);
        postElement.appendChild(actions);
        
        // Adicionar à timeline
        this.timeline.appendChild(postElement);
    }
    
    // Renderiza tela de game over
    renderGameOver() {
        // O modal de game over é controlado pelo CSS e JavaScript
        // Não precisa de renderização adicional aqui
    }
    
    // Limpa a timeline
    clearTimeline() {
        this.timeline.innerHTML = '';
        this.scrollOffset = 0;
    }
}
