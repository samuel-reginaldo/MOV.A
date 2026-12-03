/* Formulário de contato (Universidades): validação, mensagens de erro e modal de sucesso.
   Obs.: o site é estático (GitHub Pages) — o envio é simulado no navegador.
   Para enviar de verdade, troque a função enviar() por um fetch() para um serviço
   como Formspree, Getform ou uma API própria. */
(function () {
  "use strict";

  var form = document.getElementById("form-contato");
  var modal = document.getElementById("modal-sucesso");
  if (!form || !modal) return;

  var lastFocus = null;

  /* ---------- Validação ---------- */
  var rules = {
    nome: function (v) {
      if (!v) return "Informe seu nome.";
      if (v.length < 3) return "Digite seu nome completo.";
      return "";
    },
    instituicao: function (v) { return v ? "" : "Informe o nome da instituição."; },
    cargo: function (v) { return v ? "" : "Selecione o seu cargo."; },
    email: function (v) {
      if (!v) return "Informe seu e-mail institucional.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Digite um e-mail válido, como nome@instituicao.edu.br.";
      return "";
    },
    mensagem: function (v) {
      if (!v) return "Escreva uma mensagem.";
      if (v.length < 10) return "Conte um pouco mais (mínimo de 10 caracteres).";
      return "";
    }
  };

  function validateField(el) {
    var rule = rules[el.name];
    if (!rule) return true;
    var msg = rule(el.value.trim());
    var wrap = el.closest(".field");
    var out = document.getElementById(el.id + "-erro");
    wrap.classList.toggle("field--error", !!msg);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    if (out) out.textContent = msg;
    return !msg;
  }

  var fields = Array.prototype.slice.call(form.querySelectorAll("input, select, textarea"));

  fields.forEach(function (el) {
    el.addEventListener("blur", function () { validateField(el); });
    el.addEventListener("input", function () {
      if (el.closest(".field").classList.contains("field--error")) validateField(el);
    });
  });

  /* ---------- Envio ---------- */
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var firstInvalid = null;
    fields.forEach(function (el) {
      if (!validateField(el) && !firstInvalid) firstInvalid = el;
    });
    if (firstInvalid) { firstInvalid.focus(); return; }

    var nome = form.elements.nome.value.trim().split(/\s+/)[0];
    enviar(new FormData(form)).then(function () {
      openModal(nome);
      form.reset();
      fields.forEach(function (el) {
        el.closest(".field").classList.remove("field--error");
        el.removeAttribute("aria-invalid");
      });
    });
  });

  // Simulação de envio. Substitua por fetch() quando houver um back-end.
  function enviar(/* data */) {
    return new Promise(function (resolve) { setTimeout(resolve, 250); });
  }

  /* ---------- Modal ---------- */
  function openModal(nome) {
    lastFocus = document.activeElement;
    var span = modal.querySelector("[data-modal-nome]");
    if (span && nome) span.textContent = nome;
    modal.hidden = false;
    modal.classList.add("is-open");
    document.body.classList.add("modal-open");
    var close = modal.querySelector("[data-modal-close]");
    if (close) close.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  modal.addEventListener("click", function (e) {
    if (e.target === modal || e.target.closest("[data-modal-close]")) closeModal();
  });

  document.addEventListener("keydown", function (e) {
    if (modal.hidden) return;
    if (e.key === "Escape") { closeModal(); return; }
    if (e.key === "Tab") {           // mantém o foco dentro do modal
      var items = modal.querySelectorAll("button, a[href]");
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
