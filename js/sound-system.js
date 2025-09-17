// ===== SISTEMA DE SOM (PLACEHOLDER) =====
class SoundSystem {
    constructor() {
        this.sounds = {
            click: this.createSound(800, 0.1),
            like: this.createSound(1000, 0.15),
            comment: this.createSound(1200, 0.2),
            share: this.createSound(600, 0.25),
            post: this.createSound(1500, 0.3),
            upgrade: this.createSound(2000, 0.4),
            error: this.createSound(300, 0.2),
            success: this.createSound(1800, 0.3)
        };
        
        this.musicPlaying = false;
        this.startBackgroundMusic();
    }
    
    // Cria um som sintético usando Web Audio API
    createSound(frequency, duration) {
        return () => {
            try {
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
                
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + duration);
            } catch (error) {
                // Fallback para console se Web Audio API não estiver disponível
                console.log(`🔊 Sound: ${frequency}Hz for ${duration}s`);
            }
        };
    }
    
    // Inicia música de fundo (placeholder)
    startBackgroundMusic() {
        if (!this.musicPlaying) {
            this.musicPlaying = true;
            console.log('🎵 Background music started');
            // Aqui poderia ser implementada uma música de fundo real
        }
    }
    
    // Para música de fundo
    stopBackgroundMusic() {
        this.musicPlaying = false;
        console.log('🎵 Background music stopped');
    }
    
    // Métodos para tocar sons específicos
    playClick() {
        this.sounds.click();
    }
    
    playLike() {
        this.sounds.like();
    }
    
    playComment() {
        this.sounds.comment();
    }
    
    playShare() {
        this.sounds.share();
    }
    
    playPost() {
        this.sounds.post();
    }
    
    playUpgrade() {
        this.sounds.upgrade();
    }
    
    playError() {
        this.sounds.error();
    }
    
    playSuccess() {
        this.sounds.success();
    }
    
    // Toca um som baseado no tipo de ação
    playActionSound(action) {
        switch (action) {
            case 'like':
                this.playLike();
                break;
            case 'comment':
                this.playComment();
                break;
            case 'share':
                this.playShare();
                break;
            case 'post':
                this.playPost();
                break;
            case 'upgrade':
                this.playUpgrade();
                break;
            default:
                this.playClick();
        }
    }
}
