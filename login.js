document.addEventListener('DOMContentLoaded', () => {
    // 1. Lógica de Animação
    const loginBox = document.querySelector('.login-box');

    setTimeout(() => {
        loginBox.classList.remove('hidden'); 
        loginBox.classList.add('visible');
    }, 100); 

    // 2. Lógica de Login
    
    // Credenciais
    const ADMIN_USERNAME = 'admin@gmail.com';
    const ADMIN_PASSWORD = 'admin123';
    const USER_USERNAME = 'senac@gmail.com';
    const USER_PASSWORD = 'senac123';
    
    // Elementos do Formulário
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('errorMessage');

    // Função para lidar com o login bem-sucedido
    const handleSuccessfulLogin = (redirectUrl) => {
        // 1. Limpa o formulário (opcional, mas bom para feedback)
        usernameInput.value = '';
        passwordInput.value = '';

        // 2. Exibe a mensagem de sucesso
        errorMessage.style.color = 'green'; // Muda a cor para verde
        errorMessage.textContent = 'Login bem-sucedido! Redirecionando...';

        // 3. Aguarda 2 segundos (2000 milissegundos) antes de redirecionar
        setTimeout(() => {
            window.location.href = redirectUrl; 
        }, 2000); // Atraso de 2 segundos
    };

    // Adicionar um ouvinte de evento para o envio do formulário
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const enteredUsername = usernameInput.value;
        const enteredPassword = passwordInput.value;

        // Limpar a mensagem de erro e restaurar a cor
        errorMessage.textContent = '';
        errorMessage.style.color = 'red'; // Cor padrão para erro

        // Verificar as credenciais
        if (enteredUsername === ADMIN_USERNAME && enteredPassword === ADMIN_PASSWORD) {
            // Login de ADMINISTRADOR bem-sucedido
            handleSuccessfulLogin('admin.html');
        } else if (enteredUsername === USER_USERNAME && enteredPassword === USER_PASSWORD) {
            // Login de USUÁRIO bem-sucedido
            handleSuccessfulLogin('index.html');
        } else {
            // Credenciais incorretas
            errorMessage.textContent = 'Usuário ou senha incorretos. Tente novamente.';
        }
    });
});