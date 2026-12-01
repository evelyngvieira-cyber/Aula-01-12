async function create(data) {
    const RESPONSE = await fetch("http://localhost:3000/usuarios",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)

        });
    return RESPONSE
}

let form = document.querySelector("form")

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let dados = new FormData(form);
    let sendData = {    
        id: crypto.randomUUID(),
        nome: dados.get("nome"),
        email: dados.get("email"),
        senha: dados.get("senha")
    }

    if (validar(sendData)) {
        await create(sendData)
        console.log("Dados enviados com sucesso")
    }
})
function validar(user) {



  let erro = document.getElementById("erro");
  let sucesso = document.getElementById("sucesso");

  erro.textContent = "";
  sucesso.textContent = "";

  // 1. Campo em branco
  if (user.email === "" || user.senha === "") {
    erro.textContent = "O envio não pode ser em branco.";
    return false;
  }

  // 2. Email inválido
  if (!user.email.includes("@") || !user.email.includes(".")) {
    erro.textContent = "O email é inválido.";
    return false;
  }

  // 3. Senha maior que 8 dígitos
  if (user.senha.length > 8) {
    erro.textContent = "Senha muito extensa.";
    return false;
  }

  sucesso.textContent = "Enviado com sucesso!";
  return true;
}

