//efeito do botão voltar ao Topo

// Função voltar ao topo
function topo() {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
    });
}

// Validação de Login
function Login(event) {
    event.preventDefault(); // Impede o envio do formulário

    var usuario = document.getElementById("usuario").value;
    var senha = document.getElementById("senha").value;

    if (usuario === 'admin' && senha === '123456') {
        window.location.href = "index.html"; // Redireciona para a página principal
    } else {
        alert("Acesso Negado. Dados incorretos"); // Exibe o alerta de erro
    }
}

// Ativar alert no botão cadastrar
function cadastro() {
    alert("Cadastrado com sucesso!");
    window.location.href = "index.html"; // Redireciona após o cadastro
}
