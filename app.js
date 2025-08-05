// app.js - Funcionalidades do aplicativo

// Botão de chat flutuante
document.querySelector('.chat-button')?.addEventListener('click', () => {
  window.location.href = 'chatsps.html';
});

// Botão de informações
document.querySelector('.info-button')?.addEventListener('click', () => {
  window.location.href = 'info.html';
});

// Interação com os cards de bot
document.querySelectorAll('.bot-card').forEach((card, index) => {
  card.addEventListener('click', function() {
    const botType = this.getAttribute('data-bot');
    // Primeiro bot (índice 0) abre RTP.html, segundo bot (índice 1) abre chat.html
    const page = index === 0 ? 'pvpduelsystem.html' : 'redchatduelbot.html';
    window.location.href = `${page}?bot=${botType}`;
  });
});

// Atualiza a interface quando o nome do usuário muda
function updateUserUI() {
  const user = auth.currentUser;
  if (user) {
    document.getElementById('userName').textContent = user.displayName || user.email;
  }
}

// Verifica se o auth está definido (para evitar erros)
if (typeof auth !== 'undefined') {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      updateUserUI();
    }
  });
}