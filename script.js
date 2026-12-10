
// MENU MOBILE

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu" : "Abrir menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// FECHAR MENU AO CLICAR EM UM LINK

const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
        menuToggle.textContent = "☰";
    });
});

// ANO AUTOMÁTICO NO RODAPÉ

document.getElementById("current-year").textContent =
    new Date().getFullYear();

// FORMULÁRIO DE CONTATO

const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

// IMPORTANTE:
// Substitua pelo número real do WhatsApp da oficina.
// Use código do país + DDD + número, somente números.
const whatsappNumber = "5541999999999";

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    const whatsappMessage =
        `Olá! Meu nome é ${name}.\n` +
        `Telefone: ${phone}\n` +
        `Serviço desejado: ${service}\n` +
        `Mensagem: ${message}`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    feedback.textContent = "Abrindo o WhatsApp...";

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
});
