// Sistema de Notificações Push - Baby RP
// Notifica administradores sobre novos formulários em tempo real

class NotificationSystem {
    constructor() {
        this.webhookUrl = 'SEU_WEBHOOK_DISCORD'; // Configure seu webhook do Discord
        this.telegramBotToken = 'SEU_BOT_TOKEN'; // Configure seu bot do Telegram
        this.telegramChatId = 'SEU_CHAT_ID'; // Configure seu chat ID
        this.emailService = 'SEU_EMAIL_SERVICE'; // Configure serviço de email
        
        this.init();
    }

    init() {
        // Verificar suporte a Service Worker
        if ('serviceWorker' in navigator) {
            this.registerServiceWorker();
        }

        // Configurar notificações push
        this.setupPushNotifications();
    }

    // Registrar Service Worker para notificações em background
    async registerServiceWorker() {
        try {
            const registration = await navigator.serviceWorker.register('/scripts/sw.js');
            console.log('✅ Service Worker registrado:', registration);
        } catch (error) {
            console.error('❌ Erro ao registrar Service Worker:', error);
        }
    }

    // Configurar notificações push
    async setupPushNotifications() {
        if ('Notification' in window) {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                console.log('✅ Permissão para notificações concedida');
            }
        }
    }

    // Enviar notificação para Discord
    async sendDiscordNotification(formData) {
        if (!this.webhookUrl || this.webhookUrl === 'SEU_WEBHOOK_DISCORD') {
            console.log('⚠️ Webhook do Discord não configurado');
            return;
        }

        const embed = {
            title: "🆕 Novo Formulário Baby RP!",
            description: "Um novo formulário foi enviado e precisa de análise.",
            color: 0xff6b9d,
            fields: [
                {
                    name: "🎮 Nome in Game",
                    value: formData.nomeGame,
                    inline: true
                },
                {
                    name: "👶 Idade",
                    value: formData.idadePersonagem + " anos",
                    inline: true
                },
                {
                    name: "👤 Nome Real",
                    value: formData.nomeReal,
                    inline: true
                },
                {
                    name: "💬 Discord",
                    value: formData.discord,
                    inline: true
                },
                {
                    name: "🆔 ID Servidor",
                    value: formData.idServidor,
                    inline: true
                },
                {
                    name: "📅 Data/Hora",
                    value: new Date().toLocaleString('pt-BR'),
                    inline: true
                }
            ],
            footer: {
                text: "Centro Lisboa Escolar - Sistema Baby RP"
            },
            timestamp: new Date().toISOString()
        };

        try {
            const response = await fetch(this.webhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    embeds: [embed],
                    content: "@here 📝 Novo formulário Baby RP para análise!"
                })
            });

            if (response.ok) {
                console.log('✅ Notificação enviada para Discord');
                return true;
            }
        } catch (error) {
            console.error('❌ Erro ao enviar para Discord:', error);
        }
        return false;
    }

    // Enviar notificação para Telegram
    async sendTelegramNotification(formData) {
        if (!this.telegramBotToken || this.telegramBotToken === 'SEU_BOT_TOKEN') {
            console.log('⚠️ Bot do Telegram não configurado');
            return;
        }

        const message = `
🆕 *Novo Formulário Baby RP!*

🎮 *Nome in Game:* ${formData.nomeGame}
👶 *Idade:* ${formData.idadePersonagem} anos
👤 *Nome Real:* ${formData.nomeReal}
💬 *Discord:* ${formData.discord}
🆔 *ID Servidor:* ${formData.idServidor}
📅 *Data/Hora:* ${new Date().toLocaleString('pt-BR')}

📋 Acesse o painel administrativo para analisar o formulário.

🏫 Centro Lisboa Escolar - Sistema Baby RP
        `;

        try {
            const response = await fetch(`https://api.telegram.org/bot${this.telegramBotToken}/sendMessage`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: this.telegramChatId,
                    text: message,
                    parse_mode: 'Markdown'
                })
            });

            if (response.ok) {
                console.log('✅ Notificação enviada para Telegram');
                return true;
            }
        } catch (error) {
            console.error('❌ Erro ao enviar para Telegram:', error);
        }
        return false;
    }

    // Enviar email de notificação
    async sendEmailNotification(formData) {
        if (!this.emailService || this.emailService === 'SEU_EMAIL_SERVICE') {
            console.log('⚠️ Serviço de email não configurado');
            return;
        }

        const emailData = {
            to: 'admin@centrolisboa.com', // Configure seu email
            subject: '🆕 Novo Formulário Baby RP - Centro Lisboa Escolar',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background: linear-gradient(135deg, #ff6b9d, #4ecdc4); padding: 20px; text-align: center; color: white;">
                        <h1>🏫 Centro Lisboa Escolar</h1>
                        <h2>🆕 Novo Formulário Baby RP!</h2>
                    </div>
                    
                    <div style="padding: 20px; background: #f8f9fa;">
                        <h3>📋 Informações do Formulário:</h3>
                        
                        <table style="width: 100%; border-collapse: collapse;">
                            <tr>
                                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">🎮 Nome in Game:</td>
                                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${formData.nomeGame}</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">👶 Idade:</td>
                                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${formData.idadePersonagem} anos</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">👤 Nome Real:</td>
                                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${formData.nomeReal}</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">💬 Discord:</td>
                                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${formData.discord}</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">🆔 ID Servidor:</td>
                                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${formData.idServidor}</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">📅 Data/Hora:</td>
                                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${new Date().toLocaleString('pt-BR')}</td>
                            </tr>
                        </table>
                        
                        <div style="margin-top: 20px; text-align: center;">
                            <a href="admin.html" style="background: linear-gradient(135deg, #ff6b9d, #4ecdc4); color: white; padding: 15px 30px; text-decoration: none; border-radius: 10px; font-weight: bold;">
                                🎯 Acessar Painel Administrativo
                            </a>
                        </div>
                    </div>
                    
                    <div style="background: #2d3436; color: white; padding: 15px; text-align: center;">
                        <p>📧 Este é um email automático do sistema Baby RP</p>
                        <p>🏫 Centro Lisboa Escolar - Sistema de Formulários</p>
                    </div>
                </div>
            `
        };

        // Aqui você pode integrar com serviços como EmailJS, SendGrid, etc.
        console.log('📧 Email preparado:', emailData);
        return true;
    }

    // Notificação push no navegador
    showBrowserNotification(formData) {
        if ('Notification' in window && Notification.permission === 'granted') {
            const notification = new Notification('🆕 Novo Formulário Baby RP!', {
                body: `${formData.nomeGame} (${formData.idadePersonagem} anos) enviou um formulário`,
                icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🏫</text></svg>',
                badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">📝</text></svg>',
                tag: 'new-form',
                requireInteraction: true,
                actions: [
                    {
                        action: 'view',
                        title: '👁️ Ver Formulário'
                    },
                    {
                        action: 'dismiss',
                        title: '❌ Dispensar'
                    }
                ]
            });

            notification.onclick = () => {
                window.open('admin.html', '_blank');
                notification.close();
            };

            // Som de notificação (opcional)
            this.playNotificationSound();
        }
    }

    // Tocar som de notificação
    playNotificationSound() {
        // Criar um som simples usando Web Audio API
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime + 0.2);

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    }

    // Enviar todas as notificações
    async sendAllNotifications(formData) {
        console.log('📢 Enviando notificações para novo formulário...');

        // Notificação no navegador (imediata)
        this.showBrowserNotification(formData);

        // Notificações externas (assíncronas)
        const promises = [
            this.sendDiscordNotification(formData),
            this.sendTelegramNotification(formData),
            this.sendEmailNotification(formData)
        ];

        try {
            const results = await Promise.allSettled(promises);
            const successful = results.filter(result => result.status === 'fulfilled' && result.value).length;
            
            console.log(`✅ ${successful} notificações enviadas com sucesso`);
            
            return {
                total: promises.length,
                successful,
                failed: promises.length - successful
            };
        } catch (error) {
            console.error('❌ Erro ao enviar notificações:', error);
            return { total: 0, successful: 0, failed: promises.length };
        }
    }

    // Configurar webhooks e tokens
    configure(config) {
        if (config.discordWebhook) {
            this.webhookUrl = config.discordWebhook;
        }
        if (config.telegramBot) {
            this.telegramBotToken = config.telegramBot;
        }
        if (config.telegramChat) {
            this.telegramChatId = config.telegramChat;
        }
        if (config.emailService) {
            this.emailService = config.emailService;
        }

        // Salvar configurações
        localStorage.setItem('notificationConfig', JSON.stringify(config));
        console.log('⚙️ Configurações de notificação atualizadas');
    }

    // Carregar configurações salvas
    loadConfig() {
        const saved = localStorage.getItem('notificationConfig');
        if (saved) {
            const config = JSON.parse(saved);
            this.configure(config);
        }
    }

    // Testar notificações
    async testNotifications() {
        const testData = {
            nomeGame: 'Teste Baby',
            idadePersonagem: '5',
            nomeReal: 'Teste Admin',
            discord: 'teste#1234',
            idServidor: 'TEST123'
        };

        console.log('🧪 Testando sistema de notificações...');
        const result = await this.sendAllNotifications(testData);
        
        return result;
    }
}

// Inicializar sistema de notificações
const notificationSystem = new NotificationSystem();

// Carregar configurações salvas
notificationSystem.loadConfig();

// Expor globalmente
window.notificationSystem = notificationSystem;

console.log('📢 Sistema de Notificações inicializado!');