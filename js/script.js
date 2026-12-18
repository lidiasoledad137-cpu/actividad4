document.addEventListener("DOMContentLoaded", () => {
    let cantidadAcumulada = 0;
    let totalAcumulado = 0;

    const botonesComprar = document.querySelectorAll(".btn-comprar");

    botonesComprar.forEach((boton) => {
        boton.addEventListener("click", () => {
            const nombre = boton.getAttribute("data-nombre");
            const precio = parseFloat(boton.getAttribute("data-precio"));

            cantidadAcumulada++;
            totalAcumulado += precio;

            alert(
                `Juego agregado: ${nombre}\n` +
                `Precio: $${precio.toFixed(2)}\n` +
                `Cantidad en carrito: ${cantidadAcumulada}\n` +
                `Total acumulado: $${totalAcumulado.toFixed(2)}`
            );

            const textoOriginal = boton.textContent;
            boton.textContent = "Agregado";
            boton.classList.remove("btn-purple");
            boton.classList.add("btn-success");
            boton.disabled = true;

            setTimeout(() => {
                boton.textContent = textoOriginal;
                boton.classList.remove("btn-success");
                boton.classList.add("btn-purple");
                boton.disabled = false;
            }, 1500);
        });
    });
});
