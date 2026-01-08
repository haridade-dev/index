# 📝 Formulário Baby RP - Centro Lisboa Escolar

Sistema de formulário para inscrição no RP de criança com sincronização automática.

## 🚀 Deploy no GitHub Pages

1. **Crie um repositório** no GitHub (ex: `form-baby-rp`)
2. **Faça upload** de todos os arquivos desta pasta
3. **Ative GitHub Pages** nas configurações do repositório
4. **Acesse** seu formulário em: `https://seu-usuario.github.io/form-baby-rp/`

## ⚙️ Configuração Pós-Deploy

Após o deploy, configure o sistema:

1. **Abra o console** do navegador (F12)
2. **Execute**: `babyRPConfig.configuracaoRapida()`
3. **Configure seus dados**:
   ```javascript
   // GitHub para sincronização
   syncSystem.apiUrl = 'https://api.github.com/repos/SEU_USUARIO/SEU_REPO';
   syncSystem.githubToken = 'SEU_TOKEN_GITHUB';
   
   // Discord para notificações (opcional)
   notificationSystem.configure({
       discordWebhook: 'https://discord.com/api/webhooks/SEU_WEBHOOK'
   });
   ```
4. **Teste**: `babyRPConfig.testarConfiguracoes()`

## 🔗 Link para Admin

Atualize o link do admin no arquivo `index.html`:
```html
<a href="https://SEU-USUARIO.github.io/admin-baby-rp/" class="admin-access">🔐 Acesso Admin</a>
```

## ✨ Funcionalidades

- ✅ Formulário completo de inscrição Baby RP
- ✅ Validação avançada de campos
- ✅ Sincronização automática com GitHub
- ✅ Notificações em tempo real
- ✅ Interface responsiva e colorida
- ✅ Backup automático local

## 📱 Arquivos Incluídos

- `index.html` - Formulário principal
- `style.css` - Estilos visuais
- `script.js` - Lógica do formulário
- `sync-system.js` - Sistema de sincronização
- `notification-system.js` - Sistema de notificações
- `configuracao-rapida.js` - Configuração automática
- `fix-form-integration.js` - Correções e integrações
- `config.js` - Configurações centralizadas

## 🎯 Como Funciona

1. **Usuário preenche** o formulário
2. **Dados são validados** automaticamente
3. **Sistema salva localmente** (backup)
4. **Sincroniza com GitHub** via API
5. **Notifica administradores** em tempo real
6. **Admin recebe** no painel administrativo

---

🏫 **Centro Lisboa Escolar** - Sistema desenvolvido para RP de criança