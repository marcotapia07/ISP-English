/* =====================================================
ISP TEMPLATE - MAIN SCRIPT

This file controls:
- Animations
- Responsive menu
- WhatsApp
- Counters
- FAQ
- Form

IMPORTANT:
Do not modify this file unless you have JavaScript knowledge
===================================================== */

/* =============================
HEADER SCROLL
Changes menu style on scroll
============================= */
window.addEventListener("scroll", () => {
  document.querySelector(".header")
    .classList.toggle("scrolled", window.scrollY > 50);
});

const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

toggle.addEventListener("click", () => {
menu.classList.toggle("active");
});

/* =============================
WHATSAPP
Check Coverage
============================= */
function checkCoverage() {

const address = document.getElementById("direccion").value;

const message = `Hello, I would like to check coverage for the following address:
${address}`;

const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;

window.open(url, "_blank");

}

/* =============================
Subscribe to Plan
============================= */
function subscribe(plan) {

const message = `Hello, I am interested in subscribing to the ${plan} plan.
Could you please check coverage in my area?`;

const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;

window.open(url, "_blank");

}

function reveal() {
  document.querySelectorAll(".reveal").forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", reveal);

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

/* =============================
GENERAL COUNTER
============================= */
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

/* ACTIVATE ONLY WHEN VISIBLE */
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

// MEGABITS COUNTER (300 Mbps)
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

/* =============================
FREQUENTLY ASKED QUESTIONS
============================= */
document.querySelectorAll(".faq-question").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;

    // close others (professional effect)
    document.querySelectorAll(".faq-item").forEach(i => {
      if (i !== item) i.classList.remove("active");
    });

    item.classList.toggle("active");
  });
});

// BENEFITS ANIMATION
const highlightCards = document.querySelectorAll(".highlight-card");

window.addEventListener("scroll", () => {
  highlightCards.forEach(card => {
    const pos = card.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      card.classList.add("active");
    }
  });
});

/* =============================
FORM
============================= */
function sendWhatsApp(e) {

e.preventDefault();

const name = document.getElementById("nombre").value;
const phone = document.getElementById("telefono").value;
const sector = document.getElementById("sector").value;

const message = `Hello, I would like information about internet service:

Name: ${name}
Phone: ${phone}
Area: ${sector}

I look forward to more information.`;

const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;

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