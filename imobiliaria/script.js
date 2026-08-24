(function () {
  'use strict';

  /* =========================================================
     CONFIGURAÇÃO — troque pelo número real da imobiliária
     Formato: código do país + DDD + número, só dígitos.
     ========================================================= */
  const CONFIG = {
    whatsappNumber: '5511999999999', // <-- SUBSTITUA pelo número real
    defaultMessage: 'Olá! Vi o site da Traço Imóveis e gostaria de mais informações.'
  };

  function waLink(message) {
    const text = encodeURIComponent(message || CONFIG.defaultMessage);
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${text}`;
  }

  // Aplica o link padrão em todos os botões de WhatsApp "genéricos"
  document.querySelectorAll(
    '#headerWhatsapp, #heroWhatsapp, #footerWhatsapp, #floatWhatsapp, #mobileWhatsapp'
  ).forEach((el) => { if (el) el.href = waLink(); });

  /* =========================================================
     DADOS DOS IMÓVEIS
     ========================================================= */
  const PROPERTIES = [
    {
      title: 'Apartamento reformado',
      place: 'Pinheiros, São Paulo',
      price: 'R$ 890.000',
      area: '78 m²',
      beds: '2 quartos',
      park: '1 vaga',
      badge: 'Novo',
      img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Cobertura duplex',
      place: 'Vila Madalena, São Paulo',
      price: 'R$ 1.750.000',
      area: '145 m²',
      beds: '3 quartos',
      park: '2 vagas',
      badge: 'Destaque',
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Casa térrea com jardim',
      place: 'Perdizes, São Paulo',
      price: 'R$ 2.100.000',
      area: '210 m²',
      beds: '4 quartos',
      park: '3 vagas',
      badge: 'Exclusivo',
      img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Studio compacto',
      place: 'Itaim Bibi, São Paulo',
      price: 'R$ 650.000',
      area: '42 m²',
      beds: '1 quarto',
      park: '1 vaga',
      badge: 'Novo',
      img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Apartamento amplo',
      place: 'Moema, São Paulo',
      price: 'R$ 1.150.000',
      area: '95 m²',
      beds: '3 quartos',
      park: '2 vagas',
      badge: 'Destaque',
      img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Loft industrial',
      place: 'Tatuapé, São Paulo',
      price: 'R$ 520.000',
      area: '60 m²',
      beds: '1 quarto',
      park: '1 vaga',
      badge: 'Oportunidade',
      img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop'
    }
  ];

  const listingsEl = document.getElementById('listings');
  if (listingsEl) {
    listingsEl.innerHTML = PROPERTIES.map((p) => `
      <article class="listing reveal">
        <div class="listing__img">
          <img src="${p.img}" alt="${p.title} em ${p.place}" loading="lazy" width="800" height="600">
          <span class="listing__badge">${p.badge}</span>
        </div>
        <div class="listing__body">
          <span class="listing__price">${p.price}</span>
          <h3 class="listing__title">${p.title}</h3>
          <span class="listing__place">${p.place}</span>
          <div class="listing__specs">
            <span>${p.area}</span><span>${p.beds}</span><span>${p.park}</span>
          </div>
          <a class="btn btn--whatsapp btn--sm btn--block listing__cta"
             href="${waLink('Olá! Tenho interesse no imóvel: ' + p.title + ' (' + p.place + ', ' + p.price + ').')}"
             target="_blank" rel="noopener">
            Quero visitar
          </a>
        </div>
      </article>
    `).join('');
  }

  /* =========================================================
     MENU MOBILE
     ========================================================= */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    nav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  /* =========================================================
     ACCORDION (FAQ)
     ========================================================= */
  document.querySelectorAll('.accordion__trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      document.querySelectorAll('.accordion__trigger').forEach((other) => {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          other.nextElementSibling.style.maxHeight = null;
        }
      });

      btn.setAttribute('aria-expanded', String(!isOpen));
      panel.style.maxHeight = isOpen ? null : panel.scrollHeight + 'px';
    });
  });

  /* =========================================================
     FORMULÁRIO -> WHATSAPP
     ========================================================= */
  const leadForm = document.getElementById('leadForm');
  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('nome').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      const interesse = document.getElementById('interesse').value;

      if (!nome || !telefone) {
        leadForm.reportValidity();
        return;
      }

      const msg = `Olá! Meu nome é ${nome}. Meu WhatsApp: ${telefone}. Tenho interesse em: ${interesse}.`;
      window.open(waLink(msg), '_blank', 'noopener');
    });
  }

  /* =========================================================
     SCROLL REVEAL
     ========================================================= */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* =========================================================
     PLANTA BAIXA — desenha ao entrar na tela
     ========================================================= */
  const heroPlan = document.querySelector('.hero__plan');
  if (heroPlan) {
    if (prefersReduced) {
      heroPlan.classList.add('is-drawn');
    } else {
      setTimeout(() => heroPlan.classList.add('is-drawn'), 350);
    }
  }

  /* =========================================================
     HEADER — sombra ao rolar
     ========================================================= */
  const header = document.getElementById('header');
  if (header) {
    const onScroll = () => {
      header.style.boxShadow = window.scrollY > 8 ? '0 6px 20px -14px rgba(20,40,61,.4)' : 'none';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* =========================================================
     ANO NO RODAPÉ
     ========================================================= */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
