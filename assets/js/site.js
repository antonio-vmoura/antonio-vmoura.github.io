// Idioma, tema, destaque da seção ativa no menu e animação de entrada.
(function () {
  "use strict";
  var root = document.documentElement;

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* armazenamento indisponível */ }
  }

  var langButton = document.getElementById("langButton");
  if (langButton) {
    langButton.addEventListener("click", function () {
      var next = root.getAttribute("data-lang") === "pt" ? "en" : "pt";
      root.setAttribute("data-lang", next);
      root.setAttribute("lang", next === "pt" ? "pt-BR" : "en");
      store("lang", next);
    });
  }

  // E-mail: o endereço só é montado e mostrado quando a pessoa clica.
  function label(en, pt) {
    return '<span class="lang-en" lang="en">' + en + '</span><span class="lang-pt" lang="pt">' + pt + "</span>";
  }

  function copyText(value, done) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(done, function () {});
      return;
    }
    var field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "absolute";
    field.style.left = "-9999px";
    document.body.appendChild(field);
    field.select();
    try { if (document.execCommand("copy")) { done(); } } catch (e) { /* sem cópia */ }
    document.body.removeChild(field);
  }

  document.querySelectorAll(".js-email").forEach(function (button) {
    button.addEventListener("click", function () {
      var address = button.getAttribute("data-u") + "@" + button.getAttribute("data-d");
      var box = button.parentNode;

      var link = document.createElement("a");
      link.className = button.className.replace("js-email", "").trim() + " email-address";
      link.href = "mailto:" + address;
      link.innerHTML = '<i class="fa-regular fa-envelope" aria-hidden="true"></i>';
      link.appendChild(document.createTextNode(address));

      var copy = document.createElement("button");
      copy.type = "button";
      copy.className = "btn btn-copy";
      copy.setAttribute("aria-label", "Copy email / Copiar e-mail");
      copy.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i>' + label("Copy", "Copiar");
      copy.addEventListener("click", function () {
        copyText(address, function () {
          copy.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>' + label("Copied", "Copiado");
        });
      });

      box.replaceChild(link, button);
      box.appendChild(copy);
      link.focus();
    });
  });

  if (!("IntersectionObserver" in window)) {
    root.classList.add("no-observer");
    return;
  }

  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        reveal.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach(function (el) { reveal.observe(el); });

  var links = {};
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    links[a.getAttribute("href").slice(1)] = a;
  });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) { return; }
      Object.keys(links).forEach(function (id) { links[id].classList.toggle("active", id === entry.target.id); });
    });
  }, { rootMargin: "-25% 0px -65% 0px" });
  Object.keys(links).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) { spy.observe(el); }
  });
})();
