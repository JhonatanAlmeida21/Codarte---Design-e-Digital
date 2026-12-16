/* =========================================================
   CODARTE — interações do site
   Layout editorial · tema escuro · identidade Codarte
   ========================================================= */
(function () {
  'use strict';

  /* -------------------------------------------------------
     CONFIGURAÇÃO — atualizar antes de publicar
  ------------------------------------------------------- */
  var WHATSAPP_OBFUSCATED = 'VlpQVEtGVQIACwRTXw==';
  var OBFUSCATION_KEY = 'codarte2026';

  function decodeWhatsAppNumber(encoded) {
    var raw = atob(encoded);
    var decoded = '';
    for (var i = 0; i < raw.length; i++) {
      decoded += String.fromCharCode(
        raw.charCodeAt(i) ^ OBFUSCATION_KEY.charCodeAt(i % OBFUSCATION_KEY.length)
      );
    }
    return decoded;
  }

  var WHATSAPP_NUMBER = decodeWhatsAppNumber(WHATSAPP_OBFUSCATED);
  var CONTACT_EMAIL = 'codarte.dd@gmail.com';
  var WA_BASE = 'https://wa.me/' + WHATSAPP_NUMBER;
  var WA_DEFAULT_TEXT = 'Olá, Codarte! Quero conversar sobre um projeto.';

  document.documentElement.classList.add('js');

  function openWhatsApp(message) {
    var url = WA_BASE + '?text=' + encodeURIComponent(message);
    var win = window.open(url, '_blank', 'noopener,noreferrer');
    if (win) win.opener = null;
  }

  /* ---------- Sincronizar links de contato ---------- */
  document.querySelectorAll('a[data-wa]').forEach(function (link) {
    link.href = WA_BASE + '?text=' + encodeURIComponent(WA_DEFAULT_TEXT);
  });

  var emailLink = document.getElementById('emailLink');
  if (emailLink) emailLink.href = 'mailto:' + CONTACT_EMAIL;
  var emailLabel = document.getElementById('emailLabel');
  if (emailLabel) emailLabel.textContent = CONTACT_EMAIL;

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Header ---------- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  var menuToggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('primaryNav');

  function closeMenu() {
    if (!menuToggle || !nav) return;
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    });
    nav.querySelectorAll('a').forEach(function (link) { link.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) closeMenu(); });
  }

  /* ---------- Navegação ativa ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.primary-nav__list a'));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-38% 0px -55% 0px', threshold: 0 });
    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---------- Animação de entrada ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  /* ---------- FAQ: um item aberto por vez ---------- */
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) { if (other !== item) other.open = false; });
    });
  });

  /* ---------- Filtro da galeria de serviços ---------- */
  var chips = document.querySelectorAll('.filter-chip');
  var cards = document.querySelectorAll('#galleryGrid .gallery-card');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var filter = chip.dataset.filter;
      chips.forEach(function (c) {
        var active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      cards.forEach(function (card) {
        var show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-visible');
      });
    });
  });

  /* ---------- Consulta de domínio ---------- */
  var domainForm = document.getElementById('domainForm');
  var domainNote = document.getElementById('domainNote');
  if (domainForm) {
    domainForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var input = document.getElementById('domainName');
      var name = (input.value || '').trim();
      if (!name) {
        input.setAttribute('aria-invalid', 'true');
        if (domainNote) domainNote.textContent = 'Digite o nome do seu negócio para continuar.';
        return;
      }
      input.removeAttribute('aria-invalid');
      openWhatsApp('Olá, Codarte! Quero consultar a disponibilidade do domínio: ' + name);
      if (domainNote) domainNote.textContent = 'Pedido enviado para o WhatsApp. Respondemos com as opções!';
    });
  }

  /* ---------- Formulário de orçamento ---------- */
  var form = document.getElementById('budgetForm');
  var formNote = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        Array.prototype.forEach.call(form.querySelectorAll('input, select, textarea'), function (field) {
          if (!field.checkValidity()) field.setAttribute('aria-invalid', 'true');
        });
        if (formNote) {
          formNote.textContent = 'Confira os campos destacados antes de continuar.';
          formNote.className = 'contact-form__note is-error';
        }
        form.reportValidity();
        return;
      }

      var value = function (name) { return (form.elements[name].value || '').trim(); };
      var message = [
        'Olá, Codarte!',
        '',
        '*Solicitação de orçamento*',
        'Nome: ' + value('nome'),
        'E-mail: ' + value('email'),
        'WhatsApp: ' + value('whatsapp'),
        'Interesse: ' + value('interesse'),
        '',
        'Sobre o projeto:',
        value('mensagem')
      ].join('\n');

      openWhatsApp(message);
      if (formNote) {
        formNote.textContent = 'Mensagem pronta no WhatsApp! É só conferir e enviar.';
        formNote.className = 'contact-form__note is-success';
      }
    });

    Array.prototype.forEach.call(form.querySelectorAll('input, select, textarea'), function (field) {
      field.addEventListener('input', function () {
        field.removeAttribute('aria-invalid');
        if (formNote && formNote.classList.contains('is-error')) {
          formNote.textContent = 'Ao enviar, abriremos o WhatsApp com sua mensagem pronta. É só conferir e enviar.';
          formNote.className = 'contact-form__note';
        }
      });
    });
  }
})();
