const EMAILJS_SERVICE_ID = "service_zqk3w1a";
const EMAILJS_TEMPLATE_ID = "template_ylo4u7g";
const EMAILJS_PUBLIC_KEY = "E5oXlKUZXgWV83dCy";

// Inicializamos 
emailjs.init(EMAILJS_PUBLIC_KEY);

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const submitBtn = form.querySelector("button[type='submit']");
    const btnText = submitBtn.querySelector(".btn-text");
    const spinner = submitBtn.querySelector(".spinner-border");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        // Capturamos y limpiamos valores
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // ==================== VALIDACIONES CON SWEETALERT2 ====================
        if (!name || !email || !subject || !message) {
            Swal.fire({
                icon: "warning",
                title: "Faltan campos",
                text: "Por favor, completa todos los campos del formulario.",
                confirmButtonColor: "#0d6efd"
            });
            return;
        }

        if (name.length < 2) {
            Swal.fire({
                icon: "error",
                title: "Nombre muy corto",
                text: "Ingresa tu nombre completo.",
                confirmButtonColor: "#0d6efd"
            });
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            Swal.fire({
                icon: "error",
                title: "Correo inválido",
                text: "Por favor, ingresa un email válido.",
                confirmButtonColor: "#0d6efd"
            });
            return;
        }

        if (message.length < 15) {
            Swal.fire({
                icon: "error",
                title: "Mensaje muy corto",
                text: "El mensaje debe tener al menos 15 caracteres.",
                confirmButtonColor: "#0d6efd"
            });
            return;
        }

        btnText.textContent = "Enviando...";
        spinner.classList.remove("d-none");
        submitBtn.disabled = true;

        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message
        })
        .then(function () {
            Swal.fire({
                icon: "success",
                title: "¡Mensaje enviado con éxito!",
                text: "Gracias " + name.split(" ")[0] + ", te responderé en menos de 24 horas.",
                confirmButtonColor: "#0d6efd"
            });
            form.reset();
        })
        .catch(function (error) {
            console.error("Error EmailJS:", error);
            Swal.fire({
                icon: "error",
                title: "No se pudo enviar",
                text: "Hubo un problema al enviar el mensaje. Puedes escribirme directamente a mi correo.",
                confirmButtonColor: "#dc3545"
            });
        })
        .finally(function () {
            btnText.textContent = "Enviar Mensaje";
            spinner.classList.add("d-none");
            submitBtn.disabled = false;
        });
    });
});