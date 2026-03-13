console.log("Site premium avançado carregado com sucesso.");

const elementosReveal = document.querySelectorAll(
  ".section-header, .about-text-card, .about-side-card, .service-card, .gallery-item, .before-after-card, .before-after-text, .price-card, .testimonial-card, .map-box, .contact-info, .contact-form, .mini-card"
);

elementosReveal.forEach((elemento) => {
  elemento.classList.add("reveal");
});

function mostrarAoRolar() {
  const alturaJanela = window.innerHeight;

  elementosReveal.forEach((elemento) => {
    const topoElemento = elemento.getBoundingClientRect().top;

    if (topoElemento < alturaJanela - 80) {
      elemento.classList.add("active");
    }
  });
}

window.addEventListener("scroll", mostrarAoRolar);
window.addEventListener("load", mostrarAoRolar);

const links = document.querySelectorAll('a[href^="#"]');

links.forEach((link) => {
  link.addEventListener("click", function (e) {
    const destino = document.querySelector(this.getAttribute("href"));

    if (destino) {
      e.preventDefault();
      destino.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !telefone || !mensagem) {
    formStatus.textContent = "Preencha todos os campos antes de enviar.";
    return;
  }

  formStatus.textContent = "Mensagem enviada com sucesso! Em um site real, ela pode ir para WhatsApp, e-mail ou formulário externo.";

  contactForm.reset();
});