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

  // E-mail: ao clicar, copia o endereço e mostra um aviso com ele. O endereço
  // aparece no aviso, então dá para copiar à mão se a cópia automática falhar.
  function label(en, pt) {
    return '<span class="lang-en" lang="en">' + en + '</span><span class="lang-pt" lang="pt">' + pt + "</span>";
  }

  function copyText(value, done, fail) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(done, fail);
      return;
    }
    var field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "absolute";
    field.style.left = "-9999px";
    document.body.appendChild(field);
    field.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(field);
    if (ok) { done(); } else { fail(); }
  }

  var toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  var toastTimer = null;

  function showToast(html, duration) {
    toast.innerHTML = html;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-visible"); }, duration);
  }

  document.querySelectorAll(".js-email").forEach(function (button) {
    var original = button.querySelector(".email-label").innerHTML;
    var resetTimer = null;
    button.addEventListener("click", function () {
      var address = button.getAttribute("data-u") + "@" + button.getAttribute("data-d");
      var safe = address.replace(/[<>&"]/g, "");
      copyText(address, function () {
        button.querySelector(".email-label").innerHTML = label("Copied", "Copiado");
        button.querySelector("i").className = "fa-solid fa-check";
        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
          button.querySelector(".email-label").innerHTML = original;
          button.querySelector("i").className = "fa-regular fa-envelope";
        }, 2500);
        showToast('<i class="fa-solid fa-check" aria-hidden="true"></i><span>' +
          label("Email copied", "E-mail copiado") + ' <strong>' + safe + "</strong></span>", 3500);
      }, function () {
        showToast('<i class="fa-regular fa-envelope" aria-hidden="true"></i><span><strong>' + safe + "</strong></span>", 8000);
      });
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
