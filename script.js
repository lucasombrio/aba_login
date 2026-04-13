const sessaoAtiva = localStorage.getItem("sessao");

if (sessaoAtiva !== null) {
    mostrarAreaLogado(sessaoAtiva);

}

function cadastrar() {
    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value;

    if (usuario === "" || senha === ""){
        exibirMensagem("Preecha o Usuario e Senha.", "erro");
        return;
    }
    if (senha.length < 4) {
        exibirMensagem("A senha deve ter ao menos 4 caracteres.", "erro");
        return;
    }

    const usuarioExistente = localStorage.getItem("usuario_" + usuario);

    if(usuarioExistente !== null) {
        exibirMensagem("Este Usario ja está cadastrado.", "erro");
        return;
    }
    localStorage.setItem("usuario_" + usuario, senha);
    exibirMensagem("Conta criada com sucesso! Faça o login.", "ok");
}

function entrar() {
    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value;

    if (usuario === "" || senha === "") {
        exibirMensagem("Preencha os dados", "erro");
        return;
    }

    const senhaSalva = localStorage.getItem("usuario_" + usuario);

    if(senhaSalva === null) {
        exibirMensagem("Usuario não encontrado", "erro");
        return;
    }

    if(senhaSalva !== senha) {
        exibirMensagem("Senha incorreta", "erro");
        return;
    }

    localStorage.setItem("sessao", usuario);
    mostrarAreaLogado(usuario);
}

function exibirMensagem(texto, tipo) {
    const mensagem = document.getElementById("mensagem");

    mensagem.textContent = texto;
    mensagem.className = "mensagem" + tipo;
    mensagem.style.display = "block";
}

function sair() {
    localStorage.removeItem("sessao");
    mostrarAreaLogin();
}

function mostrarAreaLogado(usuario){
    document.getElementById("area-login").style.display = "none";
    document.getElementById("area-logado").style.display = "block"
    document.getElementById("texto-bem-vindo").textContent = "Ola, " + usuario + ";";
}

function mostrarAreaLogin() {
    document.getElementById("area-login").style.display = "none";
    document.getElementById("area-logado").style.display = "block"
}