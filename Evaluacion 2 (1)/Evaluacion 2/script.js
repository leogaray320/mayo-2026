// =====================================================
// EVALUACIÓN 2 - Clonar el blog con JavaScript Vanilla
// =====================================================
//
// OBJETIVO:
// Recrear, usando SOLO JavaScript, la misma estructura
// que aparece en "blog-original.html".
//
// REGLAS:
// - No puedes escribir HTML directamente en index.html.
// - Debes usar métodos del DOM: createElement, appendChild,
//   textContent, setAttribute, classList, etc.
// - Puedes apoyarte en innerHTML solo si el profesor lo permite.
//
// PISTAS DE COMANDOS QUE NECESITARÁS:
//   document.getElementById("app")
//   document.createElement("tag")
//   elemento.textContent = "..."
//   elemento.classList.add("clase")
//   elemento.setAttribute("href", "#")
//   padre.appendChild(hijo)
//   elemento.addEventListener("click", funcion)
// =====================================================


// 1) Obtener el contenedor principal donde se montará el blog
const app = document.getElementById("app");
// TODO: verifica con console.log(app) que lo encontraste


// =====================================================
// 2) CREAR EL HEADER DEL BLOG
// =====================================================
// Estructura esperada:
// <header class="blog-header">
//   <h1>Mi Blog de Tecnología</h1>
//   <p class="lema">Aprendiendo JavaScript paso a paso</p>
//   <nav>
//     <ul>
//       <li><a href="#">Inicio</a></li>
//       ... (Artículos, Sobre mí, Contacto)
//     </ul>
//   </nav>
// </header>

function crearHeader() {
    // TODO: crear el elemento <header> y agregarle la clase "blog-header"
    // const header = ...
    const header = document.createElement("header");
    header.classList.add("blog-header");
    console.log("Header creado:", header);

    // TODO: crear el <h1> con el texto "Mi Blog de Tecnología"
    const titulo = document.createElement("h1");
    titulo.textContent = "Mi Blog de Tecnología";
    console.log("Título creado:", titulo);

    // TODO: crear el <p class="lema"> con el texto "Aprendiendo JavaScript paso a paso"
    const lema = document.createElement("p");
    lema.classList.add("lema");
    lema.textContent = "Aprendiendo JavaScript paso a paso";
    console.log("Lema creado:", lema);

    // TODO: crear <nav> con un <ul> y un <li><a> por cada item del menú
    // Tip: usa un array y un for / forEach
    // const items = ["Inicio", "Artículos", "Sobre mí", "Contacto"];
    const nav = document.createElement("nav");
    const menu = document.createElement("ul");
    const items = ["Inicio", "Artículos", "Sobre mí", "Contacto"];
    console.log("Menú creado:", nav, menu);

    items.forEach((item) => {
        const li = document.createElement("li");
        const enlace = document.createElement("a");
        enlace.setAttribute("href", "#");
        enlace.textContent = item;
        li.appendChild(enlace);
        menu.appendChild(li);
    });
    console.log("Items del menú creados:", menu);

    nav.appendChild(menu);
    header.appendChild(titulo);
    header.appendChild(lema);
    header.appendChild(nav);

    // TODO: agregar header al contenedor app
    // app.appendChild(header);
    app.appendChild(header);
    console.log("Header agregado al app:", app);
    
}



// =====================================================
// 3) CREAR LA SECCIÓN DE ARTÍCULOS
// =====================================================
// Cada artículo (post) tiene:
//   <article class="post">
//     <h2>Título</h2>
//     <p class="meta">Publicado el FECHA por AUTOR</p>
//     <p>Contenido...</p>
//     <button class="btn-leer">Leer más</button>
//   </article>

// Datos de los posts (úsalos tal cual)
const posts = [
    {
        titulo: "Introducción a JavaScript",
        fecha: "01/05/2026",
        autor: "Profesor",
        contenido: "JavaScript es el lenguaje más usado en la web. Permite agregar interactividad a las páginas y modificar el HTML en tiempo real."
    },
    {
        titulo: "Manipulación del DOM",
        fecha: "03/05/2026",
        autor: "Profesor",
        contenido: "El DOM (Document Object Model) es la representación del HTML que JavaScript puede modificar usando métodos como getElementById o querySelector."
    },
    {
        titulo: "Eventos en JavaScript",
        fecha: "05/05/2026",
        autor: "Profesor",
        contenido: "Los eventos permiten responder a acciones del usuario, como clics, teclas o envíos de formularios. Se usan con addEventListener."
    }
];

function crearArticulos() {
    // TODO: crear el <main class="contenido">
    const main = document.createElement("main");
    main.classList.add("contenido");
    console.log("Main creado:", main);

    // TODO: crear la <section class="articulos">
    const seccion = document.createElement("section");
    seccion.classList.add("articulos");
    console.log("Sección de artículos creada:", seccion);

    // TODO: recorrer el array "posts" y por cada uno crear un <article>
    //       con su <h2>, <p class="meta">, <p> de contenido y <button>.
    posts.forEach((post) => {
        const articulo = document.createElement("article");
        articulo.classList.add("post");

        const titulo = document.createElement("h2");
        titulo.textContent = post.titulo;

        const meta = document.createElement("p");
        meta.classList.add("meta");
        meta.textContent = `Publicado el ${post.fecha} por ${post.autor}`;

        const contenido = document.createElement("p");
        contenido.textContent = post.contenido;

        const boton = document.createElement("button");
        boton.classList.add("btn-leer");
        boton.textContent = "Leer más";
        // TODO: agregar al botón un evento click que muestre un alert
        //       con el título del post (usa addEventListener).
        boton.addEventListener("click", () => {
            alert(`Título: ${post.titulo}`);
        });

        articulo.appendChild(titulo);
        articulo.appendChild(meta);
        articulo.appendChild(contenido);
        articulo.appendChild(boton);
        seccion.appendChild(articulo);
    });
    console.log("Artículos creados:", seccion);

    main.appendChild(seccion);
    // TODO: NO olvides también crear el sidebar (ver función siguiente)
    //       y agregarlo al <main>.
    const sidebar = crearSidebar();
    main.appendChild(sidebar);

    // TODO: agregar el <main> al contenedor app
    app.appendChild(main);
    console.log("Main con artículos y sidebar agregado al app:", app);
}


// =====================================================
// 4) CREAR EL SIDEBAR (ASIDE) DE CATEGORÍAS
// =====================================================
// <aside class="sidebar">
//   <h3>Categorías</h3>
//   <ul>
//     <li>HTML</li>
//     <li>CSS</li>
//     <li>JavaScript</li>
//     <li>Frameworks</li>
//   </ul>
// </aside>

function crearSidebar() {
    // TODO: crear el <aside class="sidebar">
    const aside = document.createElement("aside");
    aside.classList.add("sidebar");
    console.log("Sidebar creado:", aside);

    // TODO: agregar el <h3> "Categorías"
    const tituloSidebar = document.createElement("h3");
    tituloSidebar.textContent = "Categorías";
    console.log("Título del sidebar creado:", tituloSidebar);

    // TODO: crear el <ul> y un <li> por cada categoría
    // const categorias = ["HTML", "CSS", "JavaScript", "Frameworks"];
    const lista = document.createElement("ul");
    const categorias = ["HTML", "CSS", "JavaScript", "Frameworks"];
    console.log("Lista de categorías creada:", lista);

    categorias.forEach((categoria) => {
        const li = document.createElement("li");
        li.textContent = categoria;
        lista.appendChild(li);
    });
    console.log("Items de categorías creados:", lista);

    aside.appendChild(tituloSidebar);
    aside.appendChild(lista);
    // TODO: devolver el aside (return aside) para insertarlo
    //       dentro del <main> en crearArticulos()
    return aside;
    console.log("Sidebar completo:", aside);
}


// =====================================================
// 5) CREAR EL FOOTER
// =====================================================
// <footer class="blog-footer">
//   <p>&copy; 2026 Mi Blog - Evaluación 2</p>
// </footer>

function crearFooter() {
    // TODO: crear el <footer class="blog-footer">
    const footer = document.createElement("footer");
    footer.classList.add("blog-footer");
    console.log("Footer creado:", footer);

    // TODO: agregar un <p> con el texto del copyright
    const texto = document.createElement("p");
    texto.innerHTML = "&copy; 2026 Mi Blog - Evaluación 2";
    console.log("Texto del footer creado:", texto);

    footer.appendChild(texto);
    // TODO: agregar el footer al contenedor app
    app.appendChild(footer);
    console.log("Footer agregado al app:", app);
}


// =====================================================
// 6) EJECUTAR TODAS LAS FUNCIONES EN ORDEN
// =====================================================
// Llama aquí a las funciones para construir el blog completo.

crearHeader();
crearArticulos();
crearFooter();

console.log("Blog generado con JavaScript ✔");
