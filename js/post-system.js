// ===== SISTEMA DE POSTAGENS =====
class PostSystem {
    constructor() {
        this.posts = [];
        this.postIdCounter = 0;
        this.lastPostTime = 0;
        this.userSystem = new UserSystem();
    }
    
    // Gera uma nova postagem
    generatePost() {
        const types = Object.keys(POST_TYPES);
        const randomType = types[Math.floor(Math.random() * types.length)];
        const typeData = POST_TYPES[randomType];
        
        const content = this.getRandomContent(randomType);
        const user = this.userSystem.getRandomUser();
        
        const post = {
            id: this.postIdCounter++,
            type: randomType,
            typeData: typeData,
            content: content,
            user: user,
            timestamp: Date.now(),
            interactions: {
                likes: 0,
                comments: 0,
                shares: 0,
                userLiked: false,
                userCommented: false,
                userShared: false
            },
            isVisible: true,
            scrollPosition: 0
        };
        
        // Desativa o usuário temporariamente para evitar repetições
        this.userSystem.deactivateUser(user.id);
        
        return post;
    }
    
    // Gera conteúdo aleatório baseado no tipo
    getRandomContent(type) {
        const contents = POST_CONTENTS[type];
        return contents[Math.floor(Math.random() * contents.length)];
    }
    
    // Adiciona uma nova postagem à timeline
    addPostToTimeline() {
        const newPost = this.generatePost();
        this.posts.unshift(newPost); // Adiciona no início da lista
        
        // Remove posts antigos se houver muitos
        if (this.posts.length > CONFIG.MAX_POSTS_ON_SCREEN * 2) {
            this.posts = this.posts.slice(0, CONFIG.MAX_POSTS_ON_SCREEN * 2);
        }
        
        return newPost;
    }
    
    // Cria uma postagem do jogador
    createPlayerPost() {
        const playerUser = this.userSystem.createPlayerUser();
        const types = Object.keys(POST_TYPES);
        const randomType = types[Math.floor(Math.random() * types.length)];
        const typeData = POST_TYPES[randomType];
        
        const content = this.getRandomContent(randomType);
        
        const post = {
            id: this.postIdCounter++,
            type: randomType,
            typeData: typeData,
            content: content,
            user: playerUser,
            timestamp: Date.now(),
            interactions: {
                likes: 0,
                comments: 0,
                shares: 0,
                userLiked: false,
                userCommented: false,
                userShared: false
            },
            isVisible: true,
            scrollPosition: 0,
            isPlayerPost: true
        };
        
        this.posts.unshift(post);
        return post;
    }
    
    // Atualiza a posição de scroll de todos os posts
    updateScrollPositions(scrollOffset) {
        this.posts.forEach((post, index) => {
            post.scrollPosition = scrollOffset + (index * (CONFIG.POST_WIDTH + CONFIG.POST_SPACING));
        });
    }
    
    // Remove posts que saíram da tela
    removeOffscreenPosts() {
        this.posts = this.posts.filter(post => post.scrollPosition > -CONFIG.POST_WIDTH);
    }
    
    // Retorna posts visíveis na tela
    getVisiblePosts() {
        return this.posts.filter(post => 
            post.scrollPosition > -CONFIG.POST_WIDTH && 
            post.scrollPosition < window.innerHeight + CONFIG.POST_WIDTH
        );
    }
    
    // Encontra um post por ID
    getPostById(id) {
        return this.posts.find(post => post.id === id);
    }
    
    // Atualiza interações de um post
    updatePostInteractions(postId, action) {
        const post = this.getPostById(postId);
        if (!post) return false;
        
        switch (action) {
            case 'like':
                if (post.interactions.userLiked) {
                    post.interactions.likes--;
                    post.interactions.userLiked = false;
                } else {
                    post.interactions.likes++;
                    post.interactions.userLiked = true;
                }
                break;
            case 'comment':
                if (!post.interactions.userCommented) {
                    post.interactions.comments++;
                    post.interactions.userCommented = true;
                }
                break;
            case 'share':
                if (!post.interactions.userShared) {
                    post.interactions.shares++;
                    post.interactions.userShared = true;
                }
                break;
        }
        
        return true;
    }
    
    // Retorna estatísticas dos posts
    getPostStats() {
        return {
            total: this.posts.length,
            visible: this.getVisiblePosts().length,
            byType: Object.keys(POST_TYPES).reduce((acc, type) => {
                acc[type] = this.posts.filter(post => post.type === type).length;
                return acc;
            }, {})
        };
    }
    
    // Limpa todos os posts (para reiniciar o jogo)
    clearAllPosts() {
        this.posts = [];
        this.postIdCounter = 0;
    }
}
