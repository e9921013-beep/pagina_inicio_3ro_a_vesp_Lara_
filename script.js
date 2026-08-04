//==============================
//      SLIDER AUTOMÁTICO
//==============================

const slides = document.querySelector(".slides");
const slide = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let contador = 0;

function mostrarSlide() {

    slides.style.transform = `translateX(-${contador * 100}%)`;

    dots.forEach(dot => dot.classList.remove("active"));

    dots[contador].classList.add("active");

}

// Botón siguiente
next.addEventListener("click", () => {

    contador++;

    if(contador >= slide.length){

        contador = 0;

    }

    mostrarSlide();

});

// Botón anterior
prev.addEventListener("click", () => {

    contador--;

    if(contador < 0){

        contador = slide.length - 1;

    }

    mostrarSlide();

});

// Cambio automático cada 5 segundos
setInterval(() => {

    contador++;

    if(contador >= slide.length){

        contador = 0;

    }

    mostrarSlide();

},5000);

// Clic en los puntitos
dots.forEach((dot,index)=>{

    dot.addEventListener("click",()=>{

        contador=index;

        mostrarSlide();

    });

});


//==============================
//      ZOOM PRODUCTOS
//==============================

const productos = document.querySelectorAll(".producto");

const overlay = document.getElementById("overlay");

const imagenZoom = document.getElementById("imagenZoom");

const tituloZoom = document.getElementById("tituloZoom");

const precioZoom = document.getElementById("precioZoom");

const cerrar = document.querySelector(".cerrar");

productos.forEach(producto=>{

    producto.addEventListener("click",()=>{

        const img = producto.querySelector("img").src;

        const titulo = producto.querySelector("h2").textContent;

        const precio = producto.querySelector(".precio").textContent;

        imagenZoom.src = img;

        tituloZoom.textContent = titulo;

        precioZoom.textContent = precio;

        overlay.style.display = "flex";

        document.body.style.overflow = "hidden";

    });

});

// Cerrar con la X
cerrar.addEventListener("click",()=>{

    overlay.style.display = "none";

    document.body.style.overflow = "auto";

});

// Cerrar haciendo clic fuera
overlay.addEventListener("click",(e)=>{

    if(e.target === overlay){

        overlay.style.display = "none";

        document.body.style.overflow = "auto";

    }

});


//==============================
//      EFECTO HOVER TARJETAS
//==============================

productos.forEach(producto=>{

    producto.addEventListener("mouseenter",()=>{

        producto.style.transform="translateY(-10px) scale(1.03)";

    });

    producto.addEventListener("mouseleave",()=>{

        producto.style.transform="translateY(0px) scale(1)";

    });

});


//==============================
//      EFECTO BOTONES
//==============================

const botones = document.querySelectorAll("button");

botones.forEach(boton=>{

    boton.addEventListener("mousedown",()=>{

        boton.style.transform="scale(.95)";

    });

    boton.addEventListener("mouseup",()=>{

        boton.style.transform="scale(1)";

    });

    boton.addEventListener("mouseleave",()=>{

        boton.style.transform="scale(1)";

    });

});


//==============================
//      MENSAJE CARRITO
//==============================

const botonesCarrito = document.querySelectorAll(".producto button");

botonesCarrito.forEach(btn=>{

    btn.addEventListener("click",(e)=>{

        e.stopPropagation();

        alert("Producto agregado al carrito 🛒");

    });


});