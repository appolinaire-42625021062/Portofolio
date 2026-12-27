document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".site-nav");

    // Menu mobile : ouverture et fermeture
    if (menuButton && navigation) {
        menuButton.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Fermer le menu" : "Ouvrir le menu"
            );
            menuButton.textContent = isOpen ? "×" : "☰";
        });
    }

    // Soulignement automatique de la page active
    const currentPage = document.body.dataset.page;
    document.querySelectorAll(".nav-links a[data-page]").forEach(link => {
        const isCurrentPage = link.dataset.page === currentPage;
        link.classList.toggle("active", isCurrentPage);

        if (isCurrentPage) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    // Formulaire : prépare un message dans le logiciel de messagerie.
    // Aucun serveur n'est nécessaire, mais un logiciel de messagerie doit être configuré.
    const contactForm = document.querySelector("#contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            const formData = new FormData(contactForm);
            const name = formData.get("nom");
            const email = formData.get("email");
            const subject = formData.get("sujet");
            const message = formData.get("message");

            const body =
                `Nom : ${name}\n` +
                `Adresse e-mail : ${email}\n\n` +
                `${message}`;

            const mailto =
                `mailto:appolinairehaba360@gmail.com` +
                `?subject=${encodeURIComponent(subject)}` +
                `&body=${encodeURIComponent(body)}`;

            window.location.href = mailto;
        });
    }

    // Année automatique dans le pied de page
    document.querySelectorAll("[data-current-year]").forEach(element => {
        element.textContent = new Date().getFullYear();
    });
});
