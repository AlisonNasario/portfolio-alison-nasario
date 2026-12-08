document.addEventListener("DOMContentLoaded", () => {
  // 1. Alternância de tema (escuro / claro)
  const btnTema = document.querySelector("#btn-tema");
  if (btnTema) {
    btnTema.addEventListener("click", () => {
      const modoClaroAtivo = document.body.classList.toggle("tema-claro");
      btnTema.textContent = modoClaroAtivo ? "🌙" : "☀️";
    });
  }

  // 2. Filtro dinâmico de experiências profissionais
  const botoesFiltro = document.querySelectorAll(".btn-filtro");
  const cardsExperiencia = document.querySelectorAll("#lista-experiencias .card");

  botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoesFiltro.forEach((b) => b.classList.remove("ativo"));
      botao.classList.add("ativo");

      const categoriaSelecionada = botao.dataset.filtro;

      cardsExperiencia.forEach((card) => {
        const pertenceCategoria =
          categoriaSelecionada === "todos" ||
          card.dataset.categoria === categoriaSelecionada;

        card.classList.toggle("oculto", !pertenceCategoria);
      });
    });
  });

  // 3 e 4. Validação personalizada e feedback de envio do formulário
  const formContato = document.querySelector("#form-contato");
  const feedbackForm = document.querySelector("#feedback-form");

  if (formContato && feedbackForm) {
    formContato.addEventListener("submit", (e) => {
      e.preventDefault();

      const campoNome = document.querySelector("#nome");
      const campoEmail = document.querySelector("#email");
      const campoMensagem = document.querySelector("#mensagem");

      const nome = campoNome ? campoNome.value.trim() : "";
      const email = campoEmail ? campoEmail.value.trim() : "";
      const mensagem = campoMensagem ? campoMensagem.value.trim() : "";
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      feedbackForm.classList.remove("feedback--erro", "feedback--sucesso");

      if (nome.length < 3) {
        feedbackForm.textContent = "Informe seu nome (pelo menos 3 caracteres).";
        feedbackForm.classList.add("feedback--erro");
        if (campoNome) campoNome.focus();
        return;
      }

      if (!email || !emailValido || (campoEmail && !campoEmail.checkValidity())) {
        feedbackForm.textContent = "Informe um endereço de e-mail válido.";
        feedbackForm.classList.add("feedback--erro");
        if (campoEmail) campoEmail.focus();
        return;
      }

      if (mensagem.length < 10) {
        feedbackForm.textContent = "Escreva uma mensagem com pelo menos 10 caracteres.";
        feedbackForm.classList.add("feedback--erro");
        if (campoMensagem) campoMensagem.focus();
        return;
      }

      feedbackForm.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada.`;
      feedbackForm.classList.add("feedback--sucesso");
      formContato.reset();
    });
  }
});