const registerForm = document.getElementById("registerForm");

if(registerForm){
    registerForm.addEventListener("submit", function(event){
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("registerMessage");

        if(password !== confirmPassword){
            message.textContent = "As palavras-passes não coincidem";
            return;
        }
        message.textContent = `Conta de ${name} prepartada para o registo!`;
    });
}

const loginForm = document.getElementById("loginForm");

if(loginForm){
    loginForm.addEventListener("submit", function(event){
        event.preventDefault();
        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        if(!email || !password){
            message.textContent = "Preencha todos os campos";
            return;
        }
        message.textContent = "Dados recebidos. O login será ligado ao servidor em breve.";
    });
}