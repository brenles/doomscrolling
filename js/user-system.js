// ===== SISTEMA DE USUÁRIOS =====
class UserSystem {
    constructor() {
        this.users = [];
        this.currentUserIndex = 0;
        this.initializeUsers();
    }
    
    // Inicializa a lista de usuários
    initializeUsers() {
        for (let i = 0; i < USERNAMES.length; i++) {
            const username = USERNAMES[i];
            const color = AVATAR_COLORS[i % AVATAR_COLORS.length];
            const initials = this.getInitials(username);
            
            this.users.push({
                id: i,
                username: username,
                avatarColor: color,
                initials: initials,
                isActive: true
            });
        }
    }
    
    // Gera iniciais do nome de usuário
    getInitials(username) {
        // Remove @ e pega as primeiras letras
        const cleanName = username.replace('@', '');
        const words = cleanName.split('_');
        
        if (words.length >= 2) {
            return (words[0][0] + words[1][0]).toUpperCase();
        } else {
            return cleanName.substring(0, 2).toUpperCase();
        }
    }
    
    // Retorna um usuário aleatório
    getRandomUser() {
        const activeUsers = this.users.filter(user => user.isActive);
        if (activeUsers.length === 0) {
            // Se não há usuários ativos, reativa todos
            this.users.forEach(user => user.isActive = true);
            return this.users[Math.floor(Math.random() * this.users.length)];
        }
        
        return activeUsers[Math.floor(Math.random() * activeUsers.length)];
    }
    
    // Retorna um usuário específico por ID
    getUserById(id) {
        return this.users.find(user => user.id === id);
    }
    
    // Desativa um usuário (para evitar repetições muito próximas)
    deactivateUser(userId) {
        const user = this.getUserById(userId);
        if (user) {
            user.isActive = false;
            // Reativa o usuário após um tempo
            setTimeout(() => {
                user.isActive = true;
            }, 30000); // 30 segundos
        }
    }
    
    // Retorna estatísticas dos usuários
    getUserStats() {
        return {
            total: this.users.length,
            active: this.users.filter(user => user.isActive).length,
            inactive: this.users.filter(user => !user.isActive).length
        };
    }
    
    // Gera um nome de usuário único (para posts do jogador)
    generatePlayerUsername() {
        const playerNames = [
            '@eu_mesmo', '@jogador', '@doom_scroller', '@feed_master',
            '@social_gamer', '@timeline_king', '@scroll_pro', '@like_boss'
        ];
        return playerNames[Math.floor(Math.random() * playerNames.length)];
    }
    
    // Cria um usuário temporário para posts do jogador
    createPlayerUser() {
        return {
            id: -1, // ID especial para o jogador
            username: this.generatePlayerUsername(),
            avatarColor: '#4ecdc4', // Cor especial para o jogador
            initials: 'EU',
            isActive: true,
            isPlayer: true
        };
    }
}
