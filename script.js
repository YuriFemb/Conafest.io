/* ==========================
   BOTÓN EXPLORAR
========================== */

const boton =
document.getElementById("btnExplorar");

if(boton){

    boton.addEventListener("click", () => {

        document
        .getElementById("proyectos")
        .scrollIntoView({

            behavior:"smooth"

        });

    });

}

/* ==========================
   APARICIÓN DE TARJETAS
========================== */

const tarjetas =
document.querySelectorAll(".tarjeta");

const observador =
new IntersectionObserver(

(entries)=>{

    entries.forEach(

        (entrada)=>{

            if(entrada.isIntersecting){

                entrada.target.classList.add("visible");

            }

        }

    );

},

{
    threshold:0.15
}

);

tarjetas.forEach(

(tarjeta)=>{

    observador.observe(tarjeta);

}

);

/* ==========================
   PARALLAX PLANETA
========================== */

const planeta =
document.querySelector(".earth");

window.addEventListener(

"mousemove",

(e)=>{

    if(!planeta) return;

    const x =
    (window.innerWidth / 2 - e.clientX) / 40;

    const y =
    (window.innerHeight / 2 - e.clientY) / 40;

    planeta.style.transform =

    `translate(${x}px, ${y}px)`;

}

);

/* ==========================
   MOVIMIENTO DE ORBES
========================== */

const orbes =
document.querySelectorAll(".orb");

window.addEventListener(

"mousemove",

(e)=>{

    const mouseX =
    e.clientX / window.innerWidth;

    const mouseY =
    e.clientY / window.innerHeight;

    orbes.forEach(

        (orb,index)=>{

            const velocidad =
            (index + 1) * 10;

            const moverX =
            (mouseX - 0.5) * velocidad;

            const moverY =
            (mouseY - 0.5) * velocidad;

            orb.style.transform =

            `translate(${moverX}px, ${moverY}px)`;

        }

    );

}

);

/* ==========================
   EFECTO BRILLO TARJETAS
========================== */

tarjetas.forEach(

(tarjeta)=>{

    tarjeta.addEventListener(

        "mousemove",

        (e)=>{

            const rect =
            tarjeta.getBoundingClientRect();

            const x =
            e.clientX - rect.left;

            const y =
            e.clientY - rect.top;

            tarjeta.style.background =

            `radial-gradient(
                circle at ${x}px ${y}px,
                rgba(255,255,255,0.95),
                rgba(255,255,255,0.85) 40%,
                rgba(255,255,255,1) 100%
            )`;

        }

    );

    tarjeta.addEventListener(

        "mouseleave",

        ()=>{

            tarjeta.style.background =
            "white";

        }

    );

}

);

/* ==========================
   ANIMACIÓN HERO
========================== */

window.addEventListener(

"load",

()=>{

    document.body.classList.add("loaded");

}

);

/* ==========================
   MENSAJE
========================== */

console.log(

"🌎 ECOFEST CONALEP"
);

console.log(

"Innovación sustentable y emprendimiento verde"

);