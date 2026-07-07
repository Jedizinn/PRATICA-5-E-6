//Objetos do formulário
const form = document.getElementById('formLogin');
const email = document.getElementById('email');
const senha = document.getElementById('senha');

//Mensagem tela

const mensagemEmail = document.getElementById('mensagemEmail');
const mensagemSenha = document.getElementById('mensagemSenha');
const mensagemFinal = document.getElementById('mensagemFinal');

function validarEmail(event) {
   
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const valorEmail = email.value.trim();

    if (!emailRegex.test(valorEmail)) {
        mensagemEmail.textContent = 'Digite um e-mail válido';
        mensagemEmail.classList.remove('sucesso');
        mensagemEmail.classList.add('erro');
        return false;
    }
    mensagemEmail.textContent = 'Email válido';
    mensagemEmail.classList.remove('erro');
    mensagemEmail.classList.add('sucesso');
    return true;
}

function validarSenha(event) {
    const valorSenha = senha.value;
    if (valorSenha.length < 8) {
        mensagemSenha.textContent = 'A senha deve ter no mínimo 8 caracteres';
        mensagemSenha.classList.remove('sucesso');
        mensagemSenha.classList.add('erro');
        return false;
    }
    mensagemSenha.textContent = 'Senha válida';
    mensagemSenha.classList.remove('erro');
    mensagemSenha.classList.add('sucesso');
    return true;
}

email.addEventListener("focus", function() {
    mensagemEmail.textContent = "Use o formato nome@dominio.com";
    mensagemEmail.classList.remove('erro', 'sucesso');
});

senha.addEventListener("focus", function() {
    mensagemSenha.textContent = "A senha deve ter no mínimo 8 caracteres";
    mensagemSenha.classList.remove('erro', 'sucesso');
});

email.addEventListener("input", validarEmail);
senha.addEventListener("input", validarSenha);

email.addEventListener("blur", validarEmail);
senha.addEventListener("blur", validarSenha);

form.addEventListener('submit', function(evento) {
    evento.preventDefault();
    const emailOk = validarEmail();
    const senhaOk = validarSenha();
    if (emailOk && senhaOk) {
        mensagemFinal.textContent = 'Login realizado com sucesso!';
        mensagemFinal.classList.remove('erro');
        mensagemFinal.classList.add('sucesso');
    }
    else {
        mensagemFinal.textContent = 'Erro no login. Verifique os campos.';
        mensagemFinal.classList.remove('sucesso');
        mensagemFinal.classList.add('erro');
    }
});