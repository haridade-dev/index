// Sistema de Sincronização - Baby RP Forms
// Sincroniza dados entre formulário, painel admin e GitHub

class SyncSystem {
    constructor() {
        this.apiUrl = 'https://api.github.com/repos/SEU_USUARIO/SEU_REPO'; // Configure seu repo
        this.githubToken = 'SEU_TOKEN_GITHUB'; // Configure seu token
        this.syncInterval = 30000; // 30 segundos
        this.isOnline = navigator.onLine;
        this.pendingSync = [];
        
        this.init();
    }

    init() {
        // Verificar conexão
        window.addEventListener('online', () => {
            this.isOnline = true;
            this.syncPendingData();
        });
        
        window.addEventListener('offline', () => {
            this.isOnline = false;
        });

        // Iniciar sincronização automática
        this.startAutoSync();
        
        // Configurar notificações
        this.requestNotificationPermission();
    }

    // Solicitar permissão para notificações
    async requestNotificationPermission() {
        if ('Notification' in window) {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                console.log('✅ Notificações habilitadas');
            }
        }
    }

    // Mostrar notificação
    showNotification(title, body, icon = '🎯') {
        if ('Notification' in window && Notification.permission === 'granted') {
            const notification = new Notification(title, {
                body: body,
                icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">' + icon + '</text></svg>',
                badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🏫</text></svg>',
                tag: 'baby-rp-form',
                requireInteraction: true
            });

            notification.onclick = () => {
                window.focus();
                notification.close();
            };

            // Auto fechar após 10 segundos
            setTimeout(() => notification.close(), 10000);
        }
    }

    // Salvar dados localmente com timestamp
    saveLocalData(data, type = 'form') {
        const timestamp = new Date().toISOString();
        const localData = {
            ...data,
            timestamp,
            synced: false,
            type
        };

        // Salvar no localStorage
        let allData = JSON.parse(localStorage.getItem('syncData')) || [];
        allData.push(localData);
        localStorage.setItem('syncData', JSON.stringify(allData));

        // Adicionar à fila de sincronização
        this.pendingSync.push(localData);

        // Tentar sincronizar imediatamente
        if (this.isOnline) {
            this.syncToGitHub(localData);
        }

        return localData;
    }

    // Sincronizar com GitHub
    async syncToGitHub(data) {
        if (!this.isOnline) {
            console.log('⚠️ Offline - dados salvos localmente');
            return false;
        }

        try {
            const fileName = `forms/${data.type}_${data.timestamp.replace(/[:.]/g, '-')}.json`;
            
            // Preparar dados para GitHub
            const fileContent = {
                message: `📝 Novo ${data.type}: ${data.id || 'N/A'}`,
                content: btoa(JSON.stringify(data, null, 2)), // Base64 encode
                branch: 'main'
            };

            // Enviar para GitHub
            const response = await fetch(`${this.apiUrl}/contents/${fileName}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `token ${this.githubToken}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(fileContent)
            });

            if (response.ok) {
                // Marcar como sincronizado
                data.synced = true;
                this.updateLocalData(data);
                
                console.log('✅ Dados sincronizados com GitHub:', fileName);
                
                // Notificar sucesso
                this.showNotification(
                    '✅ Sincronização Completa',
                    `${data.type} enviado para GitHub com sucesso!`,
                    '☁️'
                );
                
                return true;
            } else {
                throw new Error(`GitHub API Error: ${response.status}`);
            }
        } catch (error) {
            console.error('❌ Erro na sincronização:', error);
            
            // Notificar erro
            this.showNotification(
                '❌ Erro de Sincronização',
                'Dados salvos localmente. Tentativa automática em breve.',
                '⚠️'
            );
            
            return false;
        }
    }

    // Atualizar dados locais
    updateLocalData(updatedData) {
        let allData = JSON.parse(localStorage.getItem('syncData')) || [];
        const index = allData.findIndex(item => item.timestamp === updatedData.timestamp);
        
        if (index !== -1) {
            allData[index] = updatedData;
            localStorage.setItem('syncData', JSON.stringify(allData));
        }
    }

    // Sincronizar dados pendentes
    async syncPendingData() {
        const pendingData = this.pendingSync.filter(item => !item.synced);
        
        for (const data of pendingData) {
            const success = await this.syncToGitHub(data);
            if (success) {
                // Remover da fila de pendentes
                this.pendingSync = this.pendingSync.filter(item => item.timestamp !== data.timestamp);
            }
        }
    }

    // Iniciar sincronização automática
    startAutoSync() {
        setInterval(() => {
            if (this.isOnline && this.pendingSync.length > 0) {
                console.log('🔄 Sincronização automática...');
                this.syncPendingData();
            }
        }, this.syncInterval);
    }

    // Buscar novos dados do GitHub
    async fetchFromGitHub() {
        if (!this.isOnline) return null;

        try {
            const response = await fetch(`${this.apiUrl}/contents/forms`, {
                headers: {
                    'Authorization': `token ${this.githubToken}`,
                }
            });

            if (response.ok) {
                const files = await response.json();
                return files;
            }
        } catch (error) {
            console.error('❌ Erro ao buscar dados do GitHub:', error);
        }
        
        return null;
    }

    // Verificar novos formulários
    async checkForNewForms() {
        const githubFiles = await this.fetchFromGitHub();
        if (!githubFiles) return;

        const localData = JSON.parse(localStorage.getItem('syncData')) || [];
        const localTimestamps = localData.map(item => item.timestamp);

        // Verificar arquivos novos no GitHub
        for (const file of githubFiles) {
            if (file.name.startsWith('form_') && !localTimestamps.includes(file.name)) {
                // Novo formulário encontrado
                this.showNotification(
                    '🆕 Novo Formulário!',
                    'Um novo formulário Baby RP foi enviado. Verifique o painel admin.',
                    '📝'
                );
            }
        }
    }

    // Exportar dados para backup
    exportBackup() {
        const allData = JSON.parse(localStorage.getItem('syncData')) || [];
        const adminForms = JSON.parse(localStorage.getItem('adminForms')) || {};
        
        const backup = {
            timestamp: new Date().toISOString(),
            syncData: allData,
            adminForms: adminForms,
            version: '1.0'
        };

        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `baby-rp-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);

        this.showNotification(
            '💾 Backup Criado',
            'Backup dos dados baixado com sucesso!',
            '📦'
        );
    }

    // Importar backup
    importBackup(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const backup = JSON.parse(e.target.result);
                
                if (backup.syncData) {
                    localStorage.setItem('syncData', JSON.stringify(backup.syncData));
                }
                
                if (backup.adminForms) {
                    localStorage.setItem('adminForms', JSON.stringify(backup.adminForms));
                }

                this.showNotification(
                    '✅ Backup Restaurado',
                    'Dados importados com sucesso! Recarregue a página.',
                    '📥'
                );
            } catch (error) {
                this.showNotification(
                    '❌ Erro no Backup',
                    'Arquivo de backup inválido.',
                    '⚠️'
                );
            }
        };
        reader.readAsText(file);
    }

    // Status da sincronização
    getSyncStatus() {
        const allData = JSON.parse(localStorage.getItem('syncData')) || [];
        const pending = allData.filter(item => !item.synced).length;
        const synced = allData.filter(item => item.synced).length;
        
        return {
            total: allData.length,
            synced,
            pending,
            isOnline: this.isOnline,
            lastSync: allData.length > 0 ? Math.max(...allData.map(item => new Date(item.timestamp))) : null
        };
    }
}

// Inicializar sistema de sincronização
const syncSystem = new SyncSystem();

// Expor funções globalmente
window.syncSystem = syncSystem;

// Integração com formulário existente
if (typeof saveFormToAdmin === 'function') {
    const originalSaveForm = saveFormToAdmin;
    window.saveFormToAdmin = function() {
        // Executar função original
        originalSaveForm();
        
        // Sincronizar dados
        const formData = new FormData(document.getElementById('babyForm'));
        const syncData = {
            id: 'FORM' + String(Date.now()).slice(-6),
            nomeGame: formData.get('nomeGame'),
            idadePersonagem: formData.get('idadePersonagem'),
            nomeReal: formData.get('nomeReal'),
            discord: formData.get('discord'),
            idServidor: formData.get('idServidor'),
            historia: formData.get('historia'),
            date: new Date().toISOString(),
            status: 'pending'
        };
        
        syncSystem.saveLocalData(syncData, 'form');
    };
}

console.log('🔄 Sistema de Sincronização inicializado!');