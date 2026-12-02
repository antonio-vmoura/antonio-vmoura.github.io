// Idioma, cópia do e-mail, destaque da seção ativa no menu e animação de entrada.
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

  // Menu: destaca a seção em que a leitura está. A seção ativa é a última
  // cujo topo já passou de uma linha perto do alto da tela; no fim da página,
  // é a última seção (Idiomas é curta e nunca chega ao alto da tela). Depois
  // de um clique no menu, o item clicado fica marcado até a rolagem parar.
  var navList = document.querySelector(".nav-links");
  var navLinks = navList ? Array.prototype.slice.call(navList.querySelectorAll("a")) : [];
  var sections = navLinks.map(function (a) {
    return document.getElementById(a.getAttribute("href").slice(1));
  });
  var activeIndex = -1;
  var clickLock = false;
  var lockTimer = null;
  var ticking = false;

  function showInNav(link) {
    if (navList.scrollWidth <= navList.clientWidth) { return; }
    var box = navList.getBoundingClientRect();
    var item = link.getBoundingClientRect();
    if (item.left < box.left || item.right > box.right - 24) {
      navList.scrollBy({ left: item.left - box.left - 16, behavior: "smooth" });
    }
  }

  function setActive(index) {
    if (index === activeIndex) { return; }
    activeIndex = index;
    navLinks.forEach(function (a, i) {
      a.classList.toggle("active", i === index);
      if (i === index) { a.setAttribute("aria-current", "true"); } else { a.removeAttribute("aria-current"); }
    });
    if (index >= 0) { showInNav(navLinks[index]); }
  }

  function currentIndex() {
    var doc = document.documentElement;
    if (window.innerHeight + window.pageYOffset >= doc.scrollHeight - 4) {
      for (var j = sections.length - 1; j >= 0; j--) { if (sections[j]) { return j; } }
    }
    var line = Math.min(window.innerHeight * 0.35, 260);
    var found = -1;
    sections.forEach(function (el, i) {
      if (el && el.getBoundingClientRect().top <= line) { found = i; }
    });
    return found;
  }

  function releaseLock(delay) {
    clearTimeout(lockTimer);
    lockTimer = setTimeout(function () { clickLock = false; }, delay);
  }

  if (navLinks.length) {
    navLinks.forEach(function (a, i) {
      a.addEventListener("click", function () {
        clickLock = true;
        setActive(i);
        releaseLock(700);
      });
    });
    window.addEventListener("scroll", function () {
      if (clickLock) { releaseLock(150); return; }
      if (ticking) { return; }
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        setActive(currentIndex());
      });
    }, { passive: true });
    window.addEventListener("resize", function () { if (!clickLock) { setActive(currentIndex()); } });
    setActive(currentIndex());
  }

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
})();
