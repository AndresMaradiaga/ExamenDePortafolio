window.onscroll = function() {
    document.querySelector('.scroll-top').style.display = 
        document.body.scrollTop > 300 || document.documentElement.scrollTop > 300
        ? "flex" : "none";
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


// Inicialización de AOS (Animate On Scroll)
AOS.init({
  duration: 800,      // Duración de la animación en ms
  easing: 'ease-out', // Tipo de easing (puedes probar 'ease-in-out', 'ease', etc.)
  once: true,         // La animación se ejecuta solo una vez (recomendado en CV/portfolio)
  offset: 100,        // Distancia en px antes de que empiece la animación
  anchorPlacement: 'top-bottom' // Puedes jugar con esto si quieres ajustar cuándo aparece
});