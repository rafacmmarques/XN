document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");
    const nome = form.querySelector("input[type='text']");
    const email = form.querySelector("input[type='email']");
    const mensagem = form.querySelector("textarea");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let erros = [];

        if (nome.value.trim() === "") {
            erros.push("Preencha o campo Nome.");
        }

        if (!validarEmail(email.value)) {
            erros.push("Digite um e-mail válido.");
        }

        if (mensagem.value.trim() === "") {
            erros.push("Escreva uma mensagem.");
        }

        if (erros.length > 0) {
            alert("⚠ Erros encontrados:\n\n" + erros.join("\n"));
        } else {
            alert("✔ Formulário enviado com sucesso!");
            form.reset();
        }
    });

    function validarEmail(email) {
        const padrao = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return padrao.test(email);
    }
});

document.addEventListener("DOMContentLoaded", () => {
  const menus = document.querySelectorAll(".sport-menu");

  menus.forEach(menu => {
    const sport = menu.getAttribute("data-sport");

    // limpa antes de preencher
    menu.innerHTML = "";

    for (let semana = 1; semana <= 4; semana++) {
      const li = document.createElement("li");
      li.innerHTML = `
        <a class="dropdown-item text-white" href="${sport}-semana${semana}.html">
          Semana ${semana}
        </a>
      `;
      menu.appendChild(li);
    }
  });
});

