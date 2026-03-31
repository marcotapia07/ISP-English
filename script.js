// HEADER SCROLL
window.addEventListener("scroll", () => {
  document.querySelector(".header")
    .classList.toggle("scrolled", window.scrollY > 50);
});

const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

toggle.addEventListener("click", () => {
menu.classList.toggle("active");
});

// WHATSAPP
// =============================
// VERIFICAR COBERTURA
// =============================
function verificarCobertura() {

const dir = document.getElementById("direccion").value;

const mensaje = `Hola, quiero verificar cobertura en la siguiente dirección:
${dir}`;

const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensaje)}`;

window.open(url, "_blank");

}

// =============================
// CONTRATAR PLAN
// =============================
function contratar(plan) {

const mensaje = `Hola, me interesa contratar el plan ${plan}. 
¿Podrían verificar cobertura en mi zona?`;

const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensaje)}`;

window.open(url, "_blank");

}

// REVEAL
function reveal() {
  document.querySelectorAll(".reveal").forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}
window.addEventListener("scroll", reveal);

// ANIMACION HERO SPEED
const heroSpeed = document.querySelector(".hero-speed");

if (heroSpeed) {
  let count = 0;
  const target = 300;

  const interval = setInterval(() => {
    count += 5;
    heroSpeed.innerText = count;

    if (count >= target) {
      heroSpeed.innerText = target;
      clearInterval(interval);
    }
  }, 20);
}

// CONTADOR GENERAL
const counters = document.querySelectorAll(".counter");

const animateCounter = (counter) => {
  const target = +counter.getAttribute("data-target");
  let current = 0;

  const duration = 1500;
  const increment = target / (duration / 16);

  const update = () => {
    current += increment;

    if (current < target) {
      counter.innerText = Math.floor(current);
      requestAnimationFrame(update);
    } else {
      counter.innerText = target;
    }
  };

  update();
};

/* ACTIVAR SOLO CUANDO APARECE */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      animateCounter(counter);
      observer.unobserve(counter);
    }
  });
}, { threshold: 0.6 });

counters.forEach(counter => observer.observe(counter));

// CONTADOR MEGAS (300 Mbps)
const mega = document.querySelector(".mega-counter");

if (mega) {
  let started = false;

  window.addEventListener("scroll", () => {
    const pos = mega.getBoundingClientRect().top;

    if (pos < window.innerHeight && !started) {
      started = true;

      let count = 0;
      const target = +mega.dataset.target;

      const interval = setInterval(() => {
        count += 10;
        mega.innerText = count;

        if (count >= target) {
          mega.innerText = target;
          clearInterval(interval);
        }
      }, 20);
    }
  });
}

counter.classList.add("done");

// FAQ
document.querySelectorAll(".faq-question").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;

    // cerrar otros (efecto pro)
    document.querySelectorAll(".faq-item").forEach(i => {
      if (i !== item) i.classList.remove("active");
    });

    item.classList.toggle("active");
  });
});

// ANIMACION BENEFICIOS
const highlightCards = document.querySelectorAll(".highlight-card");

window.addEventListener("scroll", () => {
  highlightCards.forEach(card => {
    const pos = card.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      card.classList.add("active");
    }
  });
});




// =============================
// FORMULARIO CONTACTO
// =============================
function enviarWhatsApp(e) {

e.preventDefault();

const nombre = document.getElementById("nombre").value;
const telefono = document.getElementById("telefono").value;
const sector = document.getElementById("sector").value;

const mensaje = `Hola, quiero información de internet:

Nombre: ${nombre}
Teléfono: ${telefono}
Sector: ${sector}

Quedo atento a más información.`;

const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensaje)}`;

window.open(url, "_blank");

}

window.addEventListener("scroll", () => {

const header = document.querySelector(".header");

if(window.scrollY > 50){
header.classList.add("scrolled");
}else{
header.classList.remove("scrolled");
}

});

