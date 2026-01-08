// 🚀 Configuração Rápida - Sistema de Sincronização Baby RP
// Execute este script no console do navegador para configuração automática

console.log('🚀 Iniciando configuração rápida do sistema Baby RP...');

// Função para configuração rápida
function configuracaoRapida() {
    console.log('⚙️ Configurando sistema de sincronização...');
    
    // Configurações padrão
    const configPadrao = {
        // GitHub (CONFIGURE SEUS DADOS)
        githubRepo: 'SEU_USUARIO/baby-rp-forms', // Substitua pelos seus dados
        githubToken: 'SEU_TOKEN_GITHUB', // Substitua pelo seu token
        
        // Discord (CONFIGURE SEU WEBHOOK)
        discordWebhook: 'https://discord.com/api/webhooks/SEU_WEBHOOK', // Substitua pela sua URL
        
        // Telegram (OPCIONAL)
        telegramBot: 'SEU_BOT_TOKEN', // Substitua pelo token do seu bot
        telegramChat: 'SEU_CHAT_ID', // Substitua pelo seu chat ID
        
        // Email (OPCIONAL)
        emailService: 'SEU_EMAIL_SERVICE', // Configure EmailJS
        adminEmail: 'admin@centrolisboa.com', // Seu email
        
        // Configurações de sincronização
        syncInterval: 30, // 30 segundos
        autoSync: true,
        browserNotifications: true,
        soundNotifications: true
    };
    
    // Salvar configurações
    localStorage.setItem('notificationConfig', JSON.stringify({
        discordWebhook: configPadrao.discordWebhook,
        telegramBot: configPadrao.telegramBot,
        telegramChat: configPadrao.telegramChat,
        emailService: configPadrao.emailService,
        adminEmail: configPadrao.adminEmail
    }));
    
    localStorage.setItem('syncConfig', JSON.stringify({
        githubRepo: configPadrao.githubRepo,
        githubToken: configPadrao.githubToken,
        syncInterval: configPadrao.syncInterval,
        autoSync: configPadrao.autoSync,
        browserNotifications: configPadrao.browserNotifications,
        soundNotifications: configPadrao.soundNotifications
    }));
    
    console.log('✅ Configurações salvas! Agora configure seus dados reais:');
    console.log('1. 🐙 GitHub: Crie um repositório e token');
    console.log('2. 💬 Discord: Crie um webhook no seu servidor');
    console.log('3. 📱 Telegram: Crie um bot com @BotFather (opcional)');
    console.log('4. 📧 Email: Configure EmailJS (opcional)');
    console.log('');
    console.log('🎯 Acesse config-panel.html para configurar seus dados reais!');
    
    return configPadrao;
}

// Função para testar configurações
async function testarConfiguracoes() {
    console.log('🧪 Testando configurações...');
    
    const config = JSON.parse(localStorage.getItem('notificationConfig') || '{}');
    const syncConfig = JSON.parse(localStorage.getItem('syncConfig') || '{}');
    
    let testes = {
        github: false,
        discord: false,
        telegram: false,
        notificacoes: false
    };
    
    // Testar GitHub
    if (syncConfig.githubRepo && syncConfig.githubToken && 
        !syncConfig.githubRepo.includes('SEU_') && 
        !syncConfig.githubToken.includes('SEU_')) {
        
        try {
            const response = await fetch(`https://api.github.com/repos/${syncConfig.githubRepo}`, {
                headers: { 'Authorization': `token ${syncConfig.githubToken}` }
            });
            testes.github = response.ok;
        } catch (error) {
            console.log('❌ Erro ao testar GitHub:', error.message);
        }
    }
    
    // Testar Discord
    if (config.discordWebhook && !config.discordWebhook.includes('SEU_')) {
        try {
            const response = await fetch(config.discordWebhook, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    content: '🧪 Teste automático - Sistema Baby RP funcionando!'
                })
            });
            testes.discord = response.ok;
        } catch (error) {
            console.log('❌ Erro ao testar Discord:', error.message);
        }
    }
    
    // Testar Telegram
    if (config.telegramBot && config.telegramChat && 
        !config.telegramBot.includes('SEU_') && 
        !config.telegramChat.includes('SEU_')) {
        
        try {
            const response = await fetch(`https://api.telegram.org/bot${config.telegramBot}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: config.telegramChat,
                    text: '🧪 Teste automático - Sistema Baby RP funcionando!'
                })
            });
            testes.telegram = response.ok;
        } catch (error) {
            console.log('❌ Erro ao testar Telegram:', error.message);
        }
    }
    
    // Testar notificações do navegador
    if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        testes.notificacoes = permission === 'granted';
        
        if (testes.notificacoes) {
            new Notification('🧪 Teste de Notificação', {
                body: 'Sistema Baby RP configurado com sucesso!',
                icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🏫</text></svg>'
            });
        }
    }
    
    // Mostrar resultados
    console.log('📊 Resultados dos testes:');
    console.log(`🐙 GitHub: ${testes.github ? '✅ OK' : '❌ Falhou'}`);
    console.log(`💬 Discord: ${testes.discord ? '✅ OK' : '❌ Falhou'}`);
    console.log(`📱 Telegram: ${testes.telegram ? '✅ OK' : '❌ Falhou'}`);
    console.log(`🔔 Notificações: ${testes.notificacoes ? '✅ OK' : '❌ Falhou'}`);
    
    const sucessos = Object.values(testes).filter(Boolean).length;
    console.log(`\n🎯 ${sucessos}/4 testes passaram!`);
    
    if (sucessos === 4) {
        console.log('🎉 Sistema totalmente configurado! Você receberá notificações de novos formulários.');
    } else {
        console.log('⚠️ Configure os serviços que falharam no painel de configurações.');
    }
    
    return testes;
}

// Função para simular formulário de teste
function simularFormularioTeste() {
    console.log('🧪 Simulando envio de formulário de teste...');
    
    const formularioTeste = {
        id: 'TEST' + Date.now(),
        nomeGame: 'Teste Baby',
        idadePersonagem: '5',
        nomeReal: 'Administrador Teste',
        discord: 'admin#1234',
        idServidor: 'TEST123',
        historia: 'Este é um formulário de teste para verificar se o sistema de notificações está funcionando corretamente.',
        date: new Date().toISOString(),
        status: 'pending'
    };
    
    // Salvar no localStorage
    let adminForms = JSON.parse(localStorage.getItem('adminForms')) || {
        pending: [], approved: [], rejected: []
    };
    
    adminForms.pending.push(formularioTeste);
    localStorage.setItem('adminForms', JSON.stringify(adminForms));
    
    // Enviar notificações se disponível
    if (window.notificationSystem) {
        window.notificationSystem.sendAllNotifications(formularioTeste);
    }
    
    // Sincronizar se disponível
    if (window.syncSystem) {
        window.syncSystem.saveLocalData(formularioTeste, 'form');
    }
    
    console.log('✅ Formulário de teste criado! Verifique suas notificações.');
    return formularioTeste;
}

// Função para mostrar status do sistema
function statusSistema() {
    console.log('📊 Status do Sistema Baby RP:');
    console.log('');
    
    // Verificar configurações
    const notifConfig = JSON.parse(localStorage.getItem('notificationConfig') || '{}');
    const syncConfig = JSON.parse(localStorage.getItem('syncConfig') || '{}');
    const adminForms = JSON.parse(localStorage.getItem('adminForms') || '{"pending":[],"approved":[],"rejected":[]}');
    
    console.log('⚙️ Configurações:');
    console.log(`   🐙 GitHub: ${syncConfig.githubRepo ? '✅ Configurado' : '❌ Não configurado'}`);
    console.log(`   💬 Discord: ${notifConfig.discordWebhook ? '✅ Configurado' : '❌ Não configurado'}`);
    console.log(`   📱 Telegram: ${notifConfig.telegramBot ? '✅ Configurado' : '❌ Não configurado'}`);
    console.log(`   📧 Email: ${notifConfig.emailService ? '✅ Configurado' : '❌ Não configurado'}`);
    console.log('');
    
    console.log('📋 Formulários:');
    console.log(`   ⏳ Pendentes: ${adminForms.pending.length}`);
    console.log(`   ✅ Aprovados: ${adminForms.approved.length}`);
    console.log(`   ❌ Reprovados: ${adminForms.rejected.length}`);
    console.log('');
    
    console.log('🔄 Sincronização:');
    const syncData = JSON.parse(localStorage.getItem('syncData') || '[]');
    const pendentes = syncData.filter(item => !item.synced).length;
    const sincronizados = syncData.filter(item => item.synced).length;
    console.log(`   📤 Pendentes: ${pendentes}`);
    console.log(`   ✅ Sincronizados: ${sincronizados}`);
    console.log(`   🌐 Online: ${navigator.onLine ? 'Sim' : 'Não'}`);
    console.log('');
    
    console.log('🔔 Notificações:');
    console.log(`   🌐 Navegador: ${Notification.permission === 'granted' ? '✅ Permitidas' : '❌ Bloqueadas'}`);
    console.log(`   🔧 Service Worker: ${navigator.serviceWorker ? '✅ Suportado' : '❌ Não suportado'}`);
}

// Função para limpar dados de teste
function limparDadosTeste() {
    if (confirm('⚠️ Tem certeza que deseja limpar todos os dados de teste?')) {
        localStorage.removeItem('adminForms');
        localStorage.removeItem('syncData');
        console.log('🧹 Dados de teste removidos!');
    }
}

// Expor funções globalmente
window.babyRPConfig = {
    configuracaoRapida,
    testarConfiguracoes,
    simularFormularioTeste,
    statusSistema,
    limparDadosTeste
};

// Mostrar instruções
console.log('');
console.log('🎯 COMANDOS DISPONÍVEIS:');
console.log('');
console.log('babyRPConfig.configuracaoRapida()     - Configurar sistema rapidamente');
console.log('babyRPConfig.testarConfiguracoes()    - Testar todas as configurações');
console.log('babyRPConfig.simularFormularioTeste() - Criar formulário de teste');
console.log('babyRPConfig.statusSistema()          - Ver status completo');
console.log('babyRPConfig.limparDadosTeste()       - Limpar dados de teste');
console.log('');
console.log('💡 DICA: Execute babyRPConfig.configuracaoRapida() para começar!');
console.log('');

// Auto-executar se não houver configurações
const hasConfig = localStorage.getItem('notificationConfig') || localStorage.getItem('syncConfig');
if (!hasConfig) {
    console.log('🚀 Primeira execução detectada! Executando configuração automática...');
    setTimeout(() => {
        configuracaoRapida();
        console.log('');
        console.log('🎯 Próximos passos:');
        console.log('1. Abra config-panel.html');
        console.log('2. Configure seus dados reais (GitHub, Discord, etc.)');
        console.log('3. Execute babyRPConfig.testarConfiguracoes() para testar');
    }, 1000);
}