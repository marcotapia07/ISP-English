/* =====================================================
AUTOMATIC WEBSITE CONFIGURATION

This file connects the data from global.js
to the entire website automatically.

IMPORTANT:
Do not modify this file unless you have technical knowledge.
Only edit the data inside global.js
===================================================== */


document.addEventListener("DOMContentLoaded", () => {


/* =============================
AUTOMATIC PHONE NUMBER
Replaces all phone numbers across the site
============================= */
document.querySelectorAll(".telefono").forEach(el => {
el.textContent = CONFIG.telefono;
});


/* =============================
AUTOMATIC EMAIL
Opens Gmail with a predefined message
============================= */
document.querySelectorAll(".correo-link").forEach(el => {

const subject = "Information About Internet Service";

const message = "Hello, I would like to receive more information.";

el.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONFIG.correo}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

});


/* =============================
PHONE TEXT
============================= */
document.querySelectorAll(".telefono-text").forEach(el => {
el.textContent = CONFIG.telefono;
});


/* =============================
EMAIL TEXT
============================= */
document.querySelectorAll(".correo-text").forEach(el => {
el.textContent = CONFIG.correo;
});


/* =============================
GENERAL WHATSAPP MESSAGE
============================= */
const generalMessage =
"Hello, I would like to receive information about the available internet plans and check coverage in my area.";


/* =============================
GENERAL WHATSAPP
============================= */
document.querySelectorAll(".whatsapp-link").forEach(el => {
el.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(generalMessage)}`;
});


/* =============================
WHATSAPP PLANS
============================= */
document.querySelectorAll(".whatsapp-plan").forEach(el => {

const plan = el.dataset.plan;

const message = `Hello, I am interested in subscribing to the ${plan} plan. Could you please check coverage in my area?`;

el.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;

});


/* =============================
AUTOMATIC INSTAGRAM
============================= */
document.querySelectorAll(".instagram-link").forEach(el => {
el.href = CONFIG.instagram;
});


/* =============================
AUTOMATIC FACEBOOK
============================= */
document.querySelectorAll(".facebook-link").forEach(el => {
el.href = CONFIG.facebook;
});


});


/* =====================================================
WHATSAPP TOOLTIP
Automatic floating message
===================================================== */

const tooltip = document.querySelector(".whatsapp-tooltip");

function showTooltip(){

tooltip.classList.add("active");

setTimeout(() => {

tooltip.classList.remove("active");

},4000);

}


/* =============================
Show when page loads
============================= */
setTimeout(showTooltip,2000);


/* =============================
Show every 15 seconds
============================= */
setInterval(showTooltip,15000);


/* =====================================================
END CONFIGURATION
===================================================== */