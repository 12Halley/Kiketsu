// firebase-auth.js - Sistema de autenticação simplificado

// Importações do Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.0/firebase-app.js";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/9.6.0/firebase-auth.js";

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDdqlAl5UTAJD2Ki3fT3UlQU1vsSmDdk2E",
  authDomain: "kiketsu-rpg.firebaseapp.com",
  projectId: "kiketsu-rpg",
  storageBucket: "kiketsu-rpg.appspot.com",
  messagingSenderId: "208663224756",
  appId: "1:208663224756:web:9554e76544d561e25752e1",
  measurementId: "G-TT4DZ8P10T"
};

// Inicialização do Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Elementos da DOM
const loginSection = document.getElementById('loginSection');
const registerSection = document.getElementById('registerSection');
const botsSection = document.getElementById('botsSection');

// Função para mostrar erros
function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  errorElement.textContent = message;
  setTimeout(() => errorElement.textContent = '', 5000);
}

// Controle de navegação entre telas
function showScreen(screenToShow) {
  // Esconde todas as seções
  document.querySelectorAll('.auth-box').forEach(section => {
    section.classList.remove('active');
  });
  botsSection.style.display = 'none';
  
  // Mostra a seção solicitada
  if (screenToShow === 'login') {
    loginSection.classList.add('active');
  } else if (screenToShow === 'register') {
    registerSection.classList.add('active');
  } else if (screenToShow === 'bots') {
    botsSection.style.display = 'block';
    // Mostra os botões flutuantes quando logado
    document.querySelector('.chat-button').style.display = 'flex';
    document.querySelector('.info-button').style.display = 'flex';
  }
}

// Função para inicializar os event listeners
function initEventListeners() {
  // Navegação entre telas
  document.getElementById('showRegister')?.addEventListener('click', (e) => {
    e.preventDefault();
    showScreen('register');
  });

  document.getElementById('showLogin')?.addEventListener('click', (e) => {
    e.preventDefault();
    showScreen('login');
  });

  // Login do usuário
  document.getElementById('loginBtn')?.addEventListener('click', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      // Mostra a área logada diretamente
      showScreen('bots');
      document.getElementById('userName').textContent = userCredential.user.displayName || email.split('@')[0];
    } catch (error) {
      showError('loginError', formatAuthError(error));
    }
  });

  // Registro de novo usuário
  document.getElementById('registerBtn')?.addEventListener('click', async (e) => {
    e.preventDefault();
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirm').value;
    
    // Validações
    if (password !== confirmPassword) {
      showError('registerError', 'As senhas não coincidem!');
      return;
    }
    
    if (name.length < 3) {
      showError('registerError', 'Nome deve ter pelo menos 3 caracteres');
      return;
    }
    
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Atualiza o nome do usuário
      await updateProfile(userCredential.user, {
        displayName: name
      });
      
      // Loga o usuário diretamente após registro
      showScreen('bots');
      document.getElementById('userName').textContent = name;
      
    } catch (error) {
      showError('registerError', formatAuthError(error));
    }
  });
}

// Monitoramento do estado de autenticação
onAuthStateChanged(auth, (user) => {
  if (user) {
    showScreen('bots');
    document.getElementById('userName').textContent = user.displayName || user.email.split('@')[0];
  } else {
    showScreen('login');
  }
});

// Formatador de mensagens de erro
function formatAuthError(error) {
  const errorMap = {
    'auth/invalid-email': 'E-mail inválido',
    'auth/user-disabled': 'Conta desativada',
    'auth/user-not-found': 'Usuário não encontrado',
    'auth/wrong-password': 'Senha incorreta',
    'auth/email-already-in-use': 'E-mail já cadastrado',
    'auth/operation-not-allowed': 'Operação não permitida',
    'auth/weak-password': 'Senha fraca (mínimo 6 caracteres)',
    'auth/too-many-requests': 'Muitas tentativas. Tente mais tarde.'
  };
  return errorMap[error.code] || error.message;
}

// Inicialização quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
  initEventListeners();
  showScreen('login'); // Mostra a tela de login inicialmente
});