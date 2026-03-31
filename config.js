document.addEventListener("DOMContentLoaded", () => {

// TELEFONO
document.querySelectorAll(".telefono").forEach(el => {
el.textContent = CONFIG.telefono;
});

// CORREO
document.querySelectorAll(".correo-link").forEach(el => {

const asunto = "Información sobre servicio de Internet";

const mensaje = "Hola, me gustaría recibir información.";

el.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONFIG.correo}&su=${encodeURIComponent(asunto)}&body=${encodeURIComponent(mensaje)}`;

});

// TEXTO TELEFONO
document.querySelectorAll(".telefono-text").forEach(el => {
el.textContent = CONFIG.telefono;
});

// TEXTO CORREO
document.querySelectorAll(".correo-text").forEach(el => {
el.textContent = CONFIG.correo;
});


// WHATSAPP LINK
const mensajeGeneral = 
"Hola, me gustaría recibir información sobre los planes de internet disponibles y verificar cobertura en mi zona.";


// WHATSAPP GENERAL
document.querySelectorAll(".whatsapp-link").forEach(el => {
el.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensajeGeneral)}`;
});


// PLANES
document.querySelectorAll(".whatsapp-plan").forEach(el => {

const plan = el.dataset.plan;

const mensaje = `Hola, me interesa contratar el plan ${plan}. ¿Podrían verificar cobertura en mi zona?`;

el.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensaje)}`;

});

// INSTAGRAM
document.querySelectorAll(".instagram-link").forEach(el => {
el.href = CONFIG.instagram;
});

// FACEBOOK
document.querySelectorAll(".facebook-link").forEach(el => {
el.href = CONFIG.facebook;
});

});

const tooltip = document.querySelector(".whatsapp-tooltip");

function showTooltip(){

tooltip.classList.add("active");

setTimeout(() => {

tooltip.classList.remove("active");

},4000);

}

// aparece al cargar
setTimeout(showTooltip,2000);

// aparece cada 15 segundos
setInterval(showTooltip,15000);