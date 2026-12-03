/* FAQ em acordeão: um item aberto por vez, com aria-expanded e navegação por teclado. */
(function () {
  "use strict";

  var list = document.querySelector(".faq");
  if (!list) return;

  var items = Array.prototype.slice.call(list.querySelectorAll(".faq__item"));

  function setItem(item, open) {
    var btn = item.querySelector(".faq__q");
    var panel = item.querySelector(".faq__a");
    item.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
    panel.setAttribute("aria-hidden", String(!open));
    // Conteúdo fechado não deve receber foco
    if ("inert" in panel) panel.inert = !open;
  }

  items.forEach(function (item) {
    var btn = item.querySelector(".faq__q");
    setItem(item, item.classList.contains("is-open"));

    btn.addEventListener("click", function () {
      var willOpen = !item.classList.contains("is-open");
      items.forEach(function (other) { setItem(other, other === item && willOpen); });
    });

    // Setas ↑/↓, Home e End movem o foco entre as perguntas
    btn.addEventListener("keydown", function (e) {
      var i = items.indexOf(item), target = null;
      if (e.key === "ArrowDown") target = items[(i + 1) % items.length];
      else if (e.key === "ArrowUp") target = items[(i - 1 + items.length) % items.length];
      else if (e.key === "Home") target = items[0];
      else if (e.key === "End") target = items[items.length - 1];
      if (target) { e.preventDefault(); target.querySelector(".faq__q").focus(); }
    });
  });
})();
