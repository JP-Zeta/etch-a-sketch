const body = document.querySelector("body");
body.style.backgroundColor = "grey";

const btn = document.createElement("button");
btn.id = "boton";
btn.textContent = "Iniciar";
body.appendChild(btn);


const contenedor = document.querySelector("#container");
contenedor.style.border = "solid red 2px";
contenedor.style.display = "flex";
contenedor.style.flexWrap = "wrap";


btn.addEventListener("click", function () {
    let nTamanio;
    do {
        let tamanio= prompt("digite en tamaño de la matriz: ");

        //Guard Clause
        if (tamanio === null) {
            return;
        }

        nTamanio = parseInt(tamanio);
        if (isNaN(nTamanio) || nTamanio <= 0 || nTamanio > 100) {
            alert("EL numero debe ser mayor a 0 \no menor igual a 100.");
        }
        
    } while (isNaN(nTamanio) || nTamanio <= 0 || nTamanio > 100);
    

    contenedor.innerHTML = "";
    
    const n = 960 / nTamanio;//el tamaño de cada cuadrito.

    for (let i = 0; i < nTamanio; i++) {
        for (let j = 0; j < nTamanio; j++) {
            const cuadro = document.createElement("div");
            cuadro.style.width = `${n}px`;
            cuadro.style.height = `${n}px`;
            cuadro.style.border = "1px dotted green";
            cuadro.style.boxSizing = "border-box";
            cuadro.classList.add("cuadrito");

            cuadro.style.opacity = '0';
            cuadro.setAttribute('data-opacidad', '0');

            contenedor.appendChild(cuadro);


            cuadro.addEventListener("mouseover", (e) => {
                const elemento = e.target;

                console.log(e.target);

                let opacidadActual = parseFloat(elemento.getAttribute('data-opacidad'));

                if (opacidadActual < 1) {
                    opacidadActual += 0.1;
                }

                elemento.style.opacity = opacidadActual.toString();
                elemento.setAttribute('data-opacidad', opacidadActual.toString());

                elemento.style.backgroundColor = obtenerColorAleatorio();
            });
        }
    }
});

function obtenerColorAleatorio() {
    // Genera números entre 0 y 255 para R, G, B
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}