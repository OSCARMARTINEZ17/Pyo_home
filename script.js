const botonesComprar = document.querySelectorAll(".btn-comprar");

botonesComprar.forEach((boton) => {

    boton.addEventListener("click", () => {

        const producto =
            boton.parentElement.querySelector("h3").textContent;

        const mensaje =
            `Hola, estoy interesado en ${producto}. ¿Me puedes dar más información?`;

        const url =
            `https://wa.me/573000000000?text=${encodeURIComponent(mensaje)}`;

        window.open(url, "_blank");

    });

});

// Animación al hacer scroll

const elementos = document.querySelectorAll(
    ".card, .beneficio, .testimonio"
);

const mostrar = () => {

    elementos.forEach((elemento) => {

        const posicion =
            elemento.getBoundingClientRect().top;

        if(posicion < window.innerHeight - 100){

            elemento.style.opacity = "1";
            elemento.style.transform = "translateY(0)";

        }

    });

};

elementos.forEach((elemento) => {

    elemento.style.opacity = "0";
    elemento.style.transform = "translateY(30px)";
    elemento.style.transition = "0.6s";

});

window.addEventListener("scroll", mostrar);

mostrar();