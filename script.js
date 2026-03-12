// Scroll suave para âncoras internas
document.addEventListener("click", (event) => {
  const target = event.target;
  if (target.matches('a[href^="#"]')) {
    const href = target.getAttribute("href");
    if (href && href.length > 1) {
      const section = document.querySelector(href);
      if (section) {
        event.preventDefault();
        const y = section.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({
          top: y,
          behavior: "smooth",
        });
      }
    }
  }
});

// Menu mobile
const navToggle = document.querySelector(".nav__toggle");
const navList = document.querySelector(".nav__list");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    navList.classList.toggle("open");
  });

  navList.addEventListener("click", (event) => {
    if (event.target.matches(".nav__link")) {
      navList.classList.remove("open");
    }
  });
}

// Botão voltar ao topo
const backToTopBtn = document.querySelector(".back-to-top");

function handleScroll() {
  if (!backToTopBtn) return;
  if (window.scrollY > 500) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
}

window.addEventListener("scroll", handleScroll);

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Ano do rodapé
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Animações on-scroll com IntersectionObserver
const animatedSections = document.querySelectorAll(
  ".section, .service-card, .feature, .testimonial, .gallery__item, .cta, .about, .contact"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animated");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  }
);

animatedSections.forEach((el) => {
  el.setAttribute("data-animate", "");
  observer.observe(el);
});

// Validação simples de formulário (front-end)
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = form.nome;
    const email = form.email;
    const tipo = form.tipo;
    const mensagem = form.mensagem;
    const success = form.querySelector(".form-success");

    let valid = true;

    // Limpa erros anteriores
    form.querySelectorAll(".form-error").forEach((el) => (el.textContent = ""));
    if (success) success.textContent = "";

    // Nome
    if (!nome.value.trim()) {
      showError(nome, "Informe seu nome.");
      valid = false;
    }

    // Email
    if (!email.value.trim()) {
      showError(email, "Informe seu e-mail.");
      valid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) {
      showError(email, "Informe um e-mail válido.");
      valid = false;
    }

    // Tipo
    if (!tipo.value) {
      showError(tipo, "Selecione o tipo de projeto.");
      valid = false;
    }

    // Mensagem
    if (!mensagem.value.trim()) {
      showError(mensagem, "Fale um pouco sobre o projeto.");
      valid = false;
    }

    if (!valid) return;

    // Simulação de envio
    setTimeout(() => {
      form.reset();
      if (success) {
        success.textContent =
          "Mensagem enviada com sucesso! Em breve entraremos em contato.";
      }
    }, 500);
  });
}

function showError(input, message) {
  const field = input.closest(".form-group");
  if (!field) return;
  const error = field.querySelector(".form-error");
  if (error) error.textContent = message;
}

