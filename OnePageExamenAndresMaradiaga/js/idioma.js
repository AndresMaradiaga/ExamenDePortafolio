

const langBtns = document.querySelectorAll('.lang-switch');
const translatable = document.querySelectorAll('[data-lang], [data-lang-placeholder]');

langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const language = btn.getAttribute('language'); // "spanish" o "english"

        // Cambiar todos los textos y placeholders
        translatable.forEach(el => {
            const key = el.getAttribute('data-lang') || el.getAttribute('data-lang-placeholder');

            if (key && changeLanguage[language] && changeLanguage[language][key]) {
                if (el.hasAttribute('data-lang-placeholder')) {
                    el.setAttribute('placeholder', changeLanguage[language][key]);
                } else {
                    el.textContent = changeLanguage[language][key];
                }
            }
        });

        // Actualizar botón activo
        langBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// ====== TODAS LAS TRADUCCIONES ======
const changeLanguage = {
    spanish: {
        // Navegación
        "nav-home": "Inicio",
        "nav-about": "Sobre mí",
        "nav-skills": "Habilidades",
        "nav-projects": "Proyectos",
        "nav-certs": "Certificaciones",
        "nav-contact": "Contacto",

        // Hero
        "hero-subtitle": "Técnico en Diseño y Desarrollo Web & Estudiante de Desarrollo de Software.",
        "projects-litle": "Proyectos",
        // Sobre mí
        "about-title": "Acerca de mí",
        "about-p1": "Estudio Ingeniería del Software y soy Técnico en Desarrollo y Diseño Web. Combino mi experiencia en soporte técnico con el desarrollo front-end para crear interfaces claras, modernas y funcionales.",
        "about-p2": "Me motiva trabajar en proyectos que aporten valor real, aprender de cada desafío y construir soluciones que hagan la diferencia para los usuarios.",
        "btn-projects": "Ver Proyectos",
        "btn-contact": "Contáctame",

        // Habilidades
        "skills-title": "Mis Habilidades",
        "skill-tech": "Tecnologías y Lenguajes",
        "skill-os": "Sistemas Operativos",
        "skill-db": "Bases de Datos",
        "skill-cloud": "Cloud y DevOps",
        "skill-agile": "Metodologías Ágiles",
        "skill-soft": "Habilidades Blandas",
        "skill-lang": "Idiomas",

        // Proyectos
        "projects-title": "Proyectos",
        "projects-subtitle": "Algunos de los trabajos individuales y grupales que he desarrollado",
        "p1-title": "Stockify - Sistema de Inversiones Web",
        "p1-desc": "Aplicación full-stack para operar portafolios de inversión, órdenes de compra/venta y gráficos en tiempo real.",
        "p2-title": "Codesoft - Bolsa de empleo",
        "p2-desc": "Plataforma web para publicar vacantes, filtrado avanzado y matching automático entre candidatos y empresas.",
        "p3-title": "Naturalis - Gestión de viveros",
        "p3-desc": "Sistema empresarial para control de inventario de plantas, clientes y reportes.",
        "btn-code": "Código",

        // Certificaciones
        "certs-title": "Mis Certificaciones",
        "certs-subtitle": "Títulos y certificaciones oficiales que respaldan mis conocimientos",
        "cert1-title": "Técnico en Desarrollo y Diseño Web",
        "cert1-status": "Completado • 2024",
        "cert2-title": "Introduction to Cybersecurity",
        "cert2-status": "En progreso",
        "cert3-title": "Python Essentials I",
        "cert3-status": "Completado • 2023",
        "cert4-title": "Introduction to Modern AI",
        "cert4-status": "En progreso",

        // Contacto
        "contact-title": "Contáctame",
        "contact-subtitle": "¿Deseas contactarme? ¡Escríbeme!",
        "ph-name": "Nombre",
        "ph-email": "Correo Electrónico",
        "ph-subject": "Asunto",
        "ph-message": "¿En qué puedo ayudarte?",
        "btn-send": "Enviar Mensaje",

        // Footer
        "footer": "© 2025 Andrés Maradiaga. Todos los derechos reservados."
    },

    english: {
        // Navigation
        "nav-home": "Home",
        "nav-about": "About Me",
        "nav-skills": "Skills",
        "nav-projects": "Projects",
        "nav-certs": "Certifications",
        "nav-contact": "Contact",

        // Hero
        "hero-subtitle": "Web Design and Development Technician & Software Development Student.",
        "projects-litle": "Projects",

        // About Me
        "about-title": "About Me",
        "about-p1": "I am studying Software Engineering and hold a degree as a Web Design and Development Technician. I combine my technical support experience with front-end development to create clear, modern, and functional interfaces.",
        "about-p2": "I am motivated by working on projects that add real value, learning from every challenge, and building solutions that make a difference for users.",
        "btn-projects": "View Projects",
        "btn-contact": "Contact Me",

        // Skills
        "skills-title": "My Skills",
        "skill-tech": "Technologies & Languages",
        "skill-os": "Operating Systems",
        "skill-db": "Databases",
        "skill-cloud": "Cloud & DevOps",
        "skill-agile": "Agile Methodologies",
        "skill-soft": "Soft Skills",
        "skill-lang": "Languages",

        // Projects
        "projects-title": "Projects",
        "projects-subtitle": "Some of my individual and team projects",
        "p1-title": "Stockify - Web Investment System",
        "p1-desc": "Full-stack application to manage investment portfolios, execute buy/sell orders, and view real-time charts.",
        "p2-title": "Codesoft - Job Board",
        "p2-desc": "Web platform for posting vacancies, advanced filtering, and automatic matching between candidates and companies.",
        "p3-title": "Naturalis - Nursery Management",
        "p3-desc": "Enterprise system for plant inventory control, customers, and reports.",
        "btn-code": "Code",

        // Certifications
        "certs-title": "My Certifications",
        "certs-subtitle": "Official titles and certifications that support my knowledge",
        "cert1-title": "Web Design and Development Technician",
        "cert1-status": "Completed • 2024",
        "cert2-title": "Introduction to Cybersecurity",
        "cert2-status": "In Progress",
        "cert3-title": "Python Essentials I",
        "cert3-status": "Completed • 2023",
        "cert4-title": "Introduction to Modern AI",
        "cert4-status": "In Progress",

        // Contact
        "contact-title": "Contact Me",
        "contact-subtitle": "Want to contact me? Write to me!",
        "ph-name": "Name",
        "ph-email": "Email",
        "ph-subject": "Subject",
        "ph-message": "How can I help you?",
        "btn-send": "Send Message",

        // Footer
        "footer": "© 2025 Andrés Maradiaga. All rights reserved."
    }
};
