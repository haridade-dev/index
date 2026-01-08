// Validação do formulário
document.getElementById('babyForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Verificar se todos os campos obrigatórios estão preenchidos
    const requiredFields = document.querySelectorAll('[required]');
    let allValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value || (field.type === 'radio' && !document.querySelector(`input[name="${field.name}"]:checked`))) {
            allValid = false;
            field.style.borderColor = '#e74c3c';
        } else {
            field.style.borderColor = '#27ae60';
        }
    });
    
    if (!allValid) {
        showNotification('❌ Por favor, preencha todos os campos obrigatórios!', 'error');
        return;
    }
    
    // Verificar se o checkbox de confirmação está marcado
    const confirmacao = document.getElementById('confirmacao');
    if (!confirmacao.checked) {
        showNotification('❌ Você precisa confirmar que leu e concordou com todas as regras!', 'error');
        return;
    }
    
    // Se chegou até aqui, o formulário está válido
    showSuccessAnimation();
    
    // Simular envio do formulário
    setTimeout(() => {
        // Salvar formulário no localStorage para o admin
        saveFormToAdmin();
        
        showNotification('🎉 Formulário enviado com sucesso! Aguarde a análise da equipe! 🌟', 'success');
        
        // Gerar resumo do formulário
        generateFormSummary();
    }, 2000);
});

// Função para mostrar notificações
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 10px;
        color: white;
        font-weight: bold;
        z-index: 1000;
        animation: slideIn 0.5s ease-out;
        max-width: 400px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;
    
    if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
    } else {
        notification.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 4000);
}

// Animação de sucesso
function showSuccessAnimation() {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        z-index: 9999;
        display: flex;
        justify-content: center;
        align-items: center;
        animation: fadeIn 0.5s ease-out;
    `;
    
    const successBox = document.createElement('div');
    successBox.innerHTML = `
        <div style="
            background: linear-gradient(135deg, #ff6b9d, #4ecdc4);
            padding: 50px;
            border-radius: 25px;
            text-align: center;
            color: white;
            font-size: 2em;
            animation: bounce 1s ease-out;
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        ">
            🎉✨ FORMULÁRIO ENVIADO! ✨🎉
            <div style="font-size: 0.6em; margin-top: 20px;">
                Aguarde a análise da equipe! 🌟
            </div>
        </div>
    `;
    
    overlay.appendChild(successBox);
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        overlay.style.animation = 'fadeOut 0.5s ease-out';
        setTimeout(() => {
            document.body.removeChild(overlay);
        }, 500);
    }, 2000);
}

// Gerar resumo do formulário
function generateFormSummary() {
    const formData = new FormData(document.getElementById('babyForm'));
    const summary = document.createElement('div');
    
    summary.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        z-index: 10000;
        max-width: 500px;
        max-height: 80vh;
        overflow-y: auto;
        border: 3px solid #ff6b9d;
    `;
    
    let summaryHTML = `
        <h3 style="color: #ff6b9d; text-align: center; margin-bottom: 20px;">
            📋 Resumo do Formulário Baby 📋
        </h3>
        <div style="font-size: 0.9em; line-height: 1.6;">
    `;
    
    // Adicionar dados principais
    summaryHTML += `
        <p><strong>🎮 Nome in game:</strong> ${formData.get('nomeGame')}</p>
        <p><strong>👶 Idade do personagem:</strong> ${formData.get('idadePersonagem')} anos</p>
        <p><strong>👤 Nome real:</strong> ${formData.get('nomeReal')}</p>
        <p><strong>💬 Discord:</strong> ${formData.get('discord')}</p>
        <p><strong>🆔 ID no servidor:</strong> ${formData.get('idServidor')}</p>
        <hr style="margin: 15px 0;">
        <p><strong>📚 História:</strong> Preenchida ✓</p>
        <hr style="margin: 15px 0;">
        <p><strong>✅ Todas as regras foram aceitas!</strong></p>
    `;
    
    summaryHTML += `
        </div>
        <div style="text-align: center; margin-top: 20px;">
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: linear-gradient(135deg, #ff6b9d, #4ecdc4);
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 15px;
                cursor: pointer;
                font-weight: bold;
            ">Fechar</button>
        </div>
    `;
    
    summary.innerHTML = summaryHTML;
    document.body.appendChild(summary);
}

// Adicionar efeitos visuais aos campos
document.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('focus', function() {
        this.style.transform = 'scale(1.02)';
        this.style.boxShadow = '0 5px 15px rgba(255, 107, 157, 0.3)';
    });
    
    field.addEventListener('blur', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = 'none';
    });
});

// Adicionar animações CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Adicionar confetes quando o formulário for enviado
function createConfetti() {
    const colors = ['#ff6b9d', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#a29bfe'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -10px;
            left: ${Math.random() * 100}%;
            animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
            z-index: 10000;
            border-radius: 50%;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 5000);
    }
}

// Adicionar animação de confetes
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
        }
    }
`;
document.head.appendChild(confettiStyle);

// Adicionar efeito de confetes ao envio
document.getElementById('babyForm').addEventListener('submit', function() {
    createConfetti();
});

// Validação em tempo real
document.querySelectorAll('input[required], textarea[required], select[required]').forEach(field => {
    field.addEventListener('input', function() {
        if (this.value.trim()) {
            this.style.borderColor = '#27ae60';
        } else {
            this.style.borderColor = '#e74c3c';
        }
    });
});

// Adicionar dicas interativas
document.querySelectorAll('.form-group').forEach(group => {
    const label = group.querySelector('label');
    if (label) {
        label.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.color = '#ff6b9d';
        });
        
        label.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.color = '#2d3436';
        });
    }
});

console.log('🎉 Formulário Baby RP carregado com sucesso! 🌟');

// Salvar formulário para o painel admin
function saveFormToAdmin() {
    const formData = new FormData(document.getElementById('babyForm'));
    
    const newForm = {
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
    
    // Salvar no localStorage
    let adminForms = JSON.parse(localStorage.getItem('adminForms')) || {
        pending: [],
        approved: [],
        rejected: []
    };
    
    adminForms.pending.push(newForm);
    localStorage.setItem('adminForms', JSON.stringify(adminForms));
    
    console.log('Formulário salvo para análise admin:', newForm.id);
    
    // Enviar notificações se o sistema estiver disponível
    if (window.notificationSystem) {
        window.notificationSystem.sendAllNotifications(newForm);
    }
    
    // Sincronizar dados se o sistema estiver disponível
    if (window.syncSystem) {
        window.syncSystem.saveLocalData(newForm, 'form');
    }
}
// Criar partículas mágicas flutuantes
function createMagicParticles() {
    const particlesContainer = document.getElementById('magicParticles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'magic-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 12 + 's';
        particle.style.animationDuration = (Math.random() * 8 + 8) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Efeito de confetes melhorado
function createEnhancedConfetti() {
    const colors = ['#ff6b9d', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#a29bfe', '#fd79a8', '#fdcb6e'];
    const shapes = ['🌟', '✨', '🎈', '💖', '🌈', '🎪', '🎨', '🎭'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        const isEmoji = Math.random() > 0.5;
        
        if (isEmoji) {
            confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
            confetti.style.cssText = `
                position: fixed;
                font-size: ${Math.random() * 20 + 15}px;
                top: -20px;
                left: ${Math.random() * 100}%;
                animation: emojiConfettiFall ${Math.random() * 4 + 3}s linear forwards;
                z-index: 10000;
                pointer-events: none;
            `;
        } else {
            confetti.style.cssText = `
                position: fixed;
                width: ${Math.random() * 8 + 6}px;
                height: ${Math.random() * 8 + 6}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -10px;
                left: ${Math.random() * 100}%;
                animation: enhancedConfettiFall ${Math.random() * 4 + 3}s linear forwards;
                z-index: 10000;
                border-radius: 50%;
                box-shadow: 0 0 10px rgba(0,0,0,0.3);
            `;
        }
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 7000);
    }
}

// Adicionar animações de confetes melhoradas
const enhancedConfettiStyle = document.createElement('style');
enhancedConfettiStyle.textContent = `
    @keyframes enhancedConfettiFall {
        to {
            transform: translateY(100vh) rotate(1080deg) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes emojiConfettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(enhancedConfettiStyle);

// Inicializar partículas quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    createMagicParticles();
    
    // Adicionar efeitos especiais aos campos
    document.querySelectorAll('input, textarea, select').forEach(field => {
        field.addEventListener('focus', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
            this.style.boxShadow = '0 0 25px rgba(255, 107, 157, 0.4)';
            
            // Criar pequenas partículas ao focar
            createFocusParticles(this);
        });
        
        field.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });
    });
});

// Criar partículas ao focar nos campos
function createFocusParticles(element) {
    const rect = element.getBoundingClientRect();
    const colors = ['#ff6b9d', '#4ecdc4', '#45b7d1'];
    
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            top: ${rect.top + Math.random() * rect.height}px;
            left: ${rect.left + Math.random() * rect.width}px;
            animation: focusParticleFloat 1s ease-out forwards;
            z-index: 1000;
            pointer-events: none;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1000);
    }
}

// Animação para partículas de foco
const focusParticleStyle = document.createElement('style');
focusParticleStyle.textContent = `
    @keyframes focusParticleFloat {
        0% {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
        100% {
            opacity: 0;
            transform: scale(0) translateY(-30px);
        }
    }
`;
document.head.appendChild(focusParticleStyle);

// Substituir a função de confetes original
document.getElementById('babyForm').addEventListener('submit', function() {
    createEnhancedConfetti();
});

// Efeito especial ao passar mouse nas seções
document.querySelectorAll('.section').forEach(section => {
    section.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.2)';
    });
    
    section.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    });
});

console.log('🎨 Formulário Ultra Bonito carregado com efeitos mágicos! ✨');