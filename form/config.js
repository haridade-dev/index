// 🔧 Configurações Centralizadas - Sistema Baby RP
// Arquivo de configuração principal para facilitar manutenção

const CONFIG = {
    // 🏫 Informações da Escola
    school: {
        name: 'Centro Lisboa Escolar',
        description: 'Sistema de Formulários Baby RP',
        version: '2.0.0'
    },

    // 🔗 URLs e Caminhos
    paths: {
        scripts: './scripts/',
        form: './form/',
        admin: './admin/',
        docs: './docs/'
    },

    // 🎨 Configurações de Interface
    ui: {
        theme: {
            primary: '#ff6b9d',
            secondary: '#4ecdc4',
            success: '#2ecc71',
            warning: '#f39c12',
            danger: '#e74c3c'
        },
        animations: {
            duration: 300,
            easing: 'ease-in-out'
        }
    },

    // 🔄 Configurações de Sincronização
    sync: {
        interval: 30000, // 30 segundos
        retryAttempts: 3,
        retryDelay: 5000, // 5 segundos
        batchSize: 10
    },

    // 🔔 Configurações de Notificação
    notifications: {
        browser: {
            enabled: true,
            duration: 10000, // 10 segundos
            requireInteraction: true
        },
        sound: {
            enabled: true,
            volume: 0.3
        }
    },

    // 📊 Configurações de Formulário
    form: {
        validation: {
            minNameLength: 2,
            maxNameLength: 50,
            minStoryLength: 50,
            maxStoryLength: 1000
        },
        ageRange: {
            min: 3,
            max: 8
        }
    },

    // 🔐 Configurações de Admin
    admin: {
        sessionTimeout: 3600000, // 1 hora
        autoRefresh: 60000, // 1 minuto
        itemsPerPage: 10
    },

    // 🌐 URLs de API (configurar após deploy)
    api: {
        github: {
            baseUrl: 'https://api.github.com/repos',
            repo: 'SEU_USUARIO/SEU_REPO', // Configurar
            token: 'SEU_TOKEN_GITHUB' // Configurar
        },
        discord: {
            webhook: 'SEU_WEBHOOK_DISCORD' // Configurar
        },
        telegram: {
            botToken: 'SEU_BOT_TOKEN', // Configurar
            chatId: 'SEU_CHAT_ID' // Configurar
        }
    },

    // 📱 Configurações PWA
    pwa: {
        name: 'Baby RP - Centro Lisboa',
        shortName: 'BabyRP',
        description: 'Sistema de Formulários Baby RP',
        themeColor: '#ff6b9d',
        backgroundColor: '#ffffff'
    }
};

// 🔧 Funções de Configuração
const ConfigManager = {
    // Obter configuração
    get(path) {
        return path.split('.').reduce((obj, key) => obj?.[key], CONFIG);
    },

    // Definir configuração
    set(path, value) {
        const keys = path.split('.');
        const lastKey = keys.pop();
        const target = keys.reduce((obj, key) => obj[key] = obj[key] || {}, CONFIG);
        target[lastKey] = value;
        this.save();
    },

    // Salvar configurações no localStorage
    save() {
        localStorage.setItem('babyRP_config', JSON.stringify(CONFIG));
    },

    // Carregar configurações do localStorage
    load() {
        const saved = localStorage.getItem('babyRP_config');
        if (saved) {
            Object.assign(CONFIG, JSON.parse(saved));
        }
    },

    // Resetar para padrões
    reset() {
        localStorage.removeItem('babyRP_config');
        location.reload();
    },

    // Exportar configurações
    export() {
        const blob = new Blob([JSON.stringify(CONFIG, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `baby-rp-config-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    },

    // Importar configurações
    import(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const imported = JSON.parse(e.target.result);
                Object.assign(CONFIG, imported);
                this.save();
                alert('✅ Configurações importadas com sucesso!');
            } catch (error) {
                alert('❌ Erro ao importar configurações: ' + error.message);
            }
        };
        reader.readAsText(file);
    }
};

// Carregar configurações salvas
ConfigManager.load();

// Expor globalmente
window.CONFIG = CONFIG;
window.ConfigManager = ConfigManager;

console.log('⚙️ Sistema de configuração inicializado!');