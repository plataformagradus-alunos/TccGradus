document.getElementById('registrar-form').addEventListener('submit', function(event) {
    event.preventDefault(); 

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    const confirmaSenha = document.getElementById('confirma-senha').value;

    if (senha !== confirmaSenha) {
        alert('As senhas não coincidem. Por favor, verifique.');
        return;
    }

    console.log('Dados enviados com sucesso:', { nome, email, senha });
    alert('Cadastro realizado com sucesso!');
});