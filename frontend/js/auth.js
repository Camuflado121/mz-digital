const registerForm = document.getElementById("registerForm");

if(registerForm){
    registerForm.addEventListener("submit", async function(event){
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
        try{
            const response = await fetch("http://localhost:3000/api/auth/register", {
                method: "POST",
                headers: {
                    "content-Type":"application/json"
                },
                body: JSON.stringify({
                    name:name,
                    email:email,
                    password:password
                })
            });
            const data = await response.json();

            message.textContent = data.message;
        }catch (error){
            console.error(error);
            message.textContent = "Não foi possivel comunicar com o servidor.";
        }
        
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