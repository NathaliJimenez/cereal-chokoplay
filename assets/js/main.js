// Suavizar el scroll al hacer clic en los enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Solo aplicar si el enlace tiene un destino válido
        const href = this.getAttribute('href');
        if (href !== "#") {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Mensaje de confirmación en la consola del navegador
console.log("Sitio Kinder ChokoPlay cargado con éxito. Redes sociales vinculadas.");