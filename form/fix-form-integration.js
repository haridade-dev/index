// 🔧 Correção de Integração - Formulário para Painel Admin
// Este arquivo corrige problemas de comunicação entre o formulário e o painel admin

console.log('🔧 Iniciando correção de integração...');

// Função para verificar e corrigir a estrutura de dados
function verificarEstruturaDados() {
    console.log('🔍 Verificando estrutura de dados...');
    
    let adminForms = JSON.parse(localStorage.getItem('adminForms'));
    
    if (!adminForms) {
        console.log('⚠️ Estrutura adminForms não encontrada, criando...');
        adminForms = {
            pending: [],
            approved: [],
            rejected: []
        };
        localStorage.setItem('adminForms', JSON.stringify(adminForms));
        console.log('✅ Estrutura adminForms criada');
    } else {
        console.log('✅ Estrutura adminForms encontrada');
        console.log(`   📊 Pendentes: ${adminForms.pending?.length || 0}`);
        console.log(`   📊 Aprovados: ${adminForms.approved?.length || 0}`);
        console.log(`   📊 Reprovados: ${adminForms.rejected?.length || 0}`);
    }
    
    return adminForms;
}

// Função melhorada para salvar formulário
function saveFormToAdminFixed() {
    console.log('💾 Salvando formulário com correções...');
    
    const form = document.getElementById('babyForm');
    if (!form) {
        console.error('❌ Formulário não encontrado!');
        return false;
    }
    
    const formData = new FormData(form);
    
    // Verificar se todos os campos obrigatórios estão preenchidos
    const requiredFields = ['nomeGame', 'idadePersonagem', 'nomeReal', 'discord', 'idServidor', 'historia'];
    const missingFields = [];
    
    requiredFields.forEach(field => {
        if (!formData.get(field)) {
            missingFields.push(field);
        }
    });
    
    if (missingFields.length > 0) {
        console.error('❌ Campos obrigatórios não preenchidos:', missingFields);
        return false;
    }
    
    // Criar objeto do formulário com validação
    const newForm = {
        id: 'FORM' + String(Date.now()).slice(-6),
        nomeGame: formData.get('nomeGame').trim(),
        idadePersonagem: formData.get('idadePersonagem'),
        nomeReal: formData.get('nomeReal').trim(),
        discord: formData.get('discord').trim(),
        idServidor: formData.get('idServidor').trim(),
        historia: formData.get('historia').trim(),
        
        // Campos adicionais do formulário
        frequencia: formData.get('frequencia'),
        justificativa: formData.get('justificativa'),
        comoJustificar: formData.get('comoJustificar')?.trim(),
        discordCelular: formData.get('discordCelular'),
        botProibido: formData.get('botProibido'),
        comportamentosProibidos: formData.get('comportamentosProibidos')?.trim(),
        rpSerio: formData.get('rpSerio')?.trim(),
        advertencia1: formData.get('advertencia1'),
        cocudos: formData.get('cocudos')?.trim(),
        violenciaProibida: formData.get('violenciaProibida'),
        advertencia2: formData.get('advertencia2'),
        atividades: formData.get('atividades'),
        advertencia3: formData.get('advertencia3'),
        regrasLidas: formData.get('regrasLidas'),
        acordoFinal: formData.get('acordoFinal')?.trim(),
        confirmacao: formData.get('confirmacao'),
        
        // Metadados
        date: new Date().toISOString(),
        status: 'pending',
        userAgent: navigator.userAgent,
        timestamp: Date.now()
    };
    
    console.log('📋 Dados do formulário preparados:', newForm);
    
    // Verificar e corrigir estrutura de dados
    let adminForms = verificarEstruturaDados();
    
    // Salvar no localStorage com backup
    try {
        // Fazer backup dos dados atuais
        const backup = JSON.stringify(adminForms);
        localStorage.setItem('adminForms_backup', backup);
        
        // Adicionar novo formulário
        adminForms.pending.push(newForm);
        
        // Salvar dados atualizados
        localStorage.setItem('adminForms', JSON.stringify(adminForms));
        
        console.log('✅ Formulário salvo com sucesso!');
        console.log(`📊 Total de formulários pendentes: ${adminForms.pending.length}`);
        
        // Verificar se foi realmente salvo
        const verificacao = JSON.parse(localStorage.getItem('adminForms'));
        const formularioSalvo = verificacao.pending.find(f => f.id === newForm.id);
        
        if (formularioSalvo) {
            console.log('✅ Verificação: Formulário encontrado no localStorage');
            
            // Enviar notificações
            enviarNotificacoes(newForm);
            
            // Sincronizar dados
            sincronizarDados(newForm);
            
            return newForm;
        } else {
            console.error('❌ Erro: Formulário não foi salvo corretamente');
            return false;
        }
        
    } catch (error) {
        console.error('❌ Erro ao salvar formulário:', error);
        
        // Restaurar backup se houver erro
        const backup = localStorage.getItem('adminForms_backup');
        if (backup) {
            localStorage.setItem('adminForms', backup);
            console.log('🔄 Backup restaurado');
        }
        
        return false;
    }
}

// Função para enviar notificações
function enviarNotificacoes(formData) {
    console.log('📢 Enviando notificações...');
    
    // Notificação do navegador
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('🆕 Novo Formulário Baby RP!', {
            body: `${formData.nomeGame} enviou um formulário`,
            icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🏫</text></svg>',
            tag: 'new-form'
        });
    }
    
    // Sistema de notificações externo
    if (window.notificationSystem) {
        window.notificationSystem.sendAllNotifications(formData);
        console.log('✅ Notificações externas enviadas');
    } else {
        console.log('⚠️ Sistema de notificações não disponível');
    }
}

// Função para sincronizar dados
function sincronizarDados(formData) {
    console.log('🔄 Sincronizando dados...');
    
    if (window.syncSystem) {
        window.syncSystem.saveLocalData(formData, 'form');
        console.log('✅ Dados sincronizados');
    } else {
        console.log('⚠️ Sistema de sincronização não disponível');
    }
}

// Função para testar o sistema
function testarSistema() {
    console.log('🧪 Testando sistema de formulários...');
    
    // Criar formulário de teste
    const formularioTeste = {
        id: 'TEST' + Date.now(),
        nomeGame: 'Teste Baby',
        idadePersonagem: '5',
        nomeReal: 'Teste Admin',
        discord: 'teste#1234',
        idServidor: 'TEST123',
        historia: 'Este é um formulário de teste para verificar se o sistema está funcionando.',
        date: new Date().toISOString(),
        status: 'pending'
    };
    
    // Salvar no localStorage
    let adminForms = verificarEstruturaDados();
    adminForms.pending.push(formularioTeste);
    localStorage.setItem('adminForms', JSON.stringify(adminForms));
    
    console.log('✅ Formulário de teste criado:', formularioTeste.id);
    
    // Enviar notificações
    enviarNotificacoes(formularioTeste);
    
    return formularioTeste;
}

// Função para limpar dados de teste
function limparTestes() {
    let adminForms = JSON.parse(localStorage.getItem('adminForms')) || { pending: [], approved: [], rejected: [] };
    
    // Remover formulários de teste
    adminForms.pending = adminForms.pending.filter(form => !form.id.startsWith('TEST'));
    adminForms.approved = adminForms.approved.filter(form => !form.id.startsWith('TEST'));
    adminForms.rejected = adminForms.rejected.filter(form => !form.id.startsWith('TEST'));
    
    localStorage.setItem('adminForms', JSON.stringify(adminForms));
    console.log('🧹 Formulários de teste removidos');
}

// Função para verificar status do sistema
function statusSistema() {
    console.log('📊 Status do Sistema:');
    
    const adminForms = JSON.parse(localStorage.getItem('adminForms'));
    if (adminForms) {
        console.log(`✅ Dados encontrados:`);
        console.log(`   📋 Pendentes: ${adminForms.pending.length}`);
        console.log(`   ✅ Aprovados: ${adminForms.approved.length}`);
        console.log(`   ❌ Reprovados: ${adminForms.rejected.length}`);
        
        if (adminForms.pending.length > 0) {
            console.log('📝 Últimos formulários pendentes:');
            adminForms.pending.slice(-3).forEach(form => {
                console.log(`   - ${form.id}: ${form.nomeGame} (${new Date(form.date).toLocaleString()})`);
            });
        }
    } else {
        console.log('❌ Nenhum dado encontrado');
    }
    
    console.log(`🔔 Notificações: ${Notification.permission}`);
    console.log(`🌐 Online: ${navigator.onLine}`);
    console.log(`💾 LocalStorage disponível: ${typeof Storage !== 'undefined'}`);
}

// Substituir função original se existir
if (typeof window.saveFormToAdmin === 'function') {
    console.log('🔄 Substituindo função saveFormToAdmin original...');
    window.saveFormToAdmin = saveFormToAdminFixed;
} else {
    console.log('➕ Criando função saveFormToAdmin...');
    window.saveFormToAdmin = saveFormToAdminFixed;
}

// Expor funções de utilidade
window.formFixUtils = {
    testarSistema,
    limparTestes,
    statusSistema,
    verificarEstruturaDados,
    saveFormToAdminFixed
};

// Auto-verificação na inicialização
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Correção de integração carregada!');
    verificarEstruturaDados();
    
    // Interceptar envio do formulário
    const form = document.getElementById('babyForm');
    if (form) {
        console.log('✅ Formulário encontrado, aplicando correções...');
        
        // Remover listeners antigos e adicionar novo
        const newForm = form.cloneNode(true);
        form.parentNode.replaceChild(newForm, form);
        
        newForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            console.log('📝 Formulário enviado, processando...');
            
            // Validar formulário
            const requiredFields = newForm.querySelectorAll('[required]');
            let allValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value || (field.type === 'radio' && !newForm.querySelector(`input[name="${field.name}"]:checked`))) {
                    allValid = false;
                    field.style.borderColor = '#e74c3c';
                } else {
                    field.style.borderColor = '#27ae60';
                }
            });
            
            if (!allValid) {
                console.log('❌ Validação falhou');
                if (window.showNotification) {
                    showNotification('❌ Por favor, preencha todos os campos obrigatórios!', 'error');
                }
                return;
            }
            
            // Verificar checkbox de confirmação
            const confirmacao = newForm.querySelector('#confirmacao');
            if (!confirmacao || !confirmacao.checked) {
                console.log('❌ Confirmação não marcada');
                if (window.showNotification) {
                    showNotification('❌ Você precisa confirmar que leu e concordou com todas as regras!', 'error');
                }
                return;
            }
            
            // Salvar formulário
            const resultado = saveFormToAdminFixed();
            
            if (resultado) {
                console.log('✅ Formulário processado com sucesso!');
                
                // Mostrar animação de sucesso
                if (window.showSuccessAnimation) {
                    showSuccessAnimation();
                }
                
                // Mostrar notificação de sucesso
                setTimeout(() => {
                    if (window.showNotification) {
                        showNotification('🎉 Formulário enviado com sucesso! Aguarde a análise da equipe! 🌟', 'success');
                    }
                    
                    // Gerar resumo
                    if (window.generateFormSummary) {
                        generateFormSummary();
                    }
                }, 2000);
                
                // Criar confetes
                if (window.createEnhancedConfetti) {
                    createEnhancedConfetti();
                }
            } else {
                console.log('❌ Erro ao processar formulário');
                if (window.showNotification) {
                    showNotification('❌ Erro ao enviar formulário. Tente novamente.', 'error');
                }
            }
        });
        
        console.log('✅ Event listeners atualizados');
    } else {
        console.log('⚠️ Formulário não encontrado na página');
    }
});

console.log('🔧 Correção de integração inicializada!');
console.log('');
console.log('🎯 COMANDOS DISPONÍVEIS:');
console.log('formFixUtils.testarSistema()     - Criar formulário de teste');
console.log('formFixUtils.statusSistema()     - Ver status do sistema');
console.log('formFixUtils.limparTestes()      - Limpar formulários de teste');
console.log('');