document.addEventListener('DOMContentLoaded', () => {
    // Definiciones y selectores
    const sections = document.querySelectorAll('main .section');
    const navLinks = document.querySelectorAll('.nav-link');
    const heroBtn = document.querySelector('.hero .btn');
    const carreraCards = document.querySelectorAll('.carrera-card');
    const backBtns = document.querySelectorAll('.btn-back');
    const faqItems = document.querySelectorAll('.faq-item');

    // Función principal para mostrar secciones
    function showSection(targetId) {
        sections.forEach(section => {
            section.classList.remove('active');
            section.style.display = 'none';
        });
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.style.display = 'block';
            setTimeout(() => {
                targetSection.classList.add('active');
            }, 50);
        }
    }

    // Event Listeners de Navegación
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = e.target.getAttribute('data-target');
            showSection(targetId);
        });
    });

    if (heroBtn) {
        heroBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = e.target.getAttribute('data-target');
            showSection(targetId);
        });
    }

    // Event Listeners de Carreras
    carreraCards.forEach(card => {
        card.addEventListener('click', (e) => {
            const carreraId = e.currentTarget.getAttribute('data-carrera');
            showSection('carrera-' + carreraId);
        });
    });

    // Event Listeners de Botones de Regreso
    backBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('carreras');
        });
    });

    // Event Listeners del FAQ (Preguntas Frecuentes)
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-toggle-icon');

        question.addEventListener('click', () => {
            // Cierra todos los demás ítems
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.querySelector('.faq-answer').classList.remove('open');
                    otherItem.querySelector('.faq-toggle-icon').classList.remove('open');
                }
            });

            // Abre o cierra el ítem actual
            answer.classList.toggle('open');
            icon.classList.toggle('open');
        });
    });

    // Mostrar la página de inicio por defecto
    showSection('inicio');
});

// FUNCIÓN PARA EL FORMULARIO DE CONTACTO (EN EL ÁMBITO GLOBAL)
function handleFormSubmit(event) {
    event.preventDefault();
    alert("¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.");
    const form = document.getElementById('contact-form');
    form.reset();
}

