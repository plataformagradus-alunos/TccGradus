// Seleciona o formulário de registro pelo ID
const formRegistro = document.getElementById('registrar-form');

formRegistro.addEventListener('submit', function(event) {
    // Impede o comportamento padrão do HTML de recarregar a página imediatamente
    event.preventDefault();

    // Aqui você pode adicionar a lógica para salvar os dados (localStorage, API, etc.)
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    const confirmaSenha = document.getElementById('confirma-senha').value;

    // Validação simples antes de redirecionar
    if (senha !== confirmaSenha) {
        alert('As senhas não coincidem!');
        return;
    }

    // Alerta de sucesso (opcional)
    alert(`Cadastro realizado com sucesso! Bem-vindo, ${nome}!`);

    // Redireciona o usuário para o index.html dentro da pasta "Gradus Plataforma"
    // O "../" serve para sair da pasta "registro" e encontrar a pasta da plataforma
    window.location.href = "../Gradus-Plataforma/index.html";
});