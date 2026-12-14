// GOMIRI — INTERACCIONES PRINCIPALES

document.addEventListener("DOMContentLoaded", () => {

    // MENÚ PARA CELULARES
    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");

    menuToggle.addEventListener("click", () => {
        nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
        });
    });

    // FILTROS DE PRODUCTOS
    const filters = document.querySelectorAll(".filter");
    const products = document.querySelectorAll(".product-card");

    filters.forEach(button => {
        button.addEventListener("click", () => {

            filters.forEach(filter => {
                filter.classList.remove("active");
            });

            button.classList.add("active");

            const category = button.dataset.filter;

            products.forEach(product => {
                const matches =
                    category === "all" ||
                    product.dataset.category === category;

                product.classList.toggle("hidden", !matches);
            });
        });
    });

    // FORMULARIO DEMOSTRATIVO
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            formMessage.textContent = "Completá todos los campos.";
            formMessage.classList.remove("success");
            return;
        }

        formMessage.textContent =
            "¡Gracias, " + name + "! Tu consulta fue validada correctamente. Esta es una demostración: no se enviaron datos.";

        formMessage.classList.add("success");

        contactForm.reset();
    });

});