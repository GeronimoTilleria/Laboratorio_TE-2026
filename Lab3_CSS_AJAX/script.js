// Galería de Gatos - Consumo de API con AJAX (JavaScript puro)

// URL de la API pública (thecatapi). "limit=10" pide 10 imágenes.
const API_URL = "https://api.thecatapi.com/v1/images/search?limit=10";

// Referencias a los elementos del DOM que vamos a usar.
const btnLoad = document.getElementById("btn-load");
const gallery = document.getElementById("gallery");
const statusMessage = document.getElementById("status-message");

/**
 * Pide imágenes de gatos a la API y las pinta en la galería.
 * Usa fetch mas async/await, que es la forma moderna de hacer AJAX.
 */
async function loadCats() {
    try {
        showStatus("Cargando gatos...");
        btnLoad.disabled = true; // evita clicks repetidos mientras carga

        // Hacemos la petición HTTP de forma asíncrona (no bloquea la página)
        const response = await fetch(API_URL);

        //  fetch NO lanza error automáticamente si la API responde 404/500,
        //    así que hay que chequear ok a mano.
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        // Convertimos el cuerpo de la response (JSON en texto) a un array de objetos JS
        const cats = await response.json();

        // 4) Pintamos las imágenes en el DOM
        paintingGallery(cats);
        showStatus("");
    } catch (error) {
        // Si falla la red, el DNS, o el throw de arriba, cae acá
        console.error("Error al cargar los gatos:", error);
        showStatus(
            "Ocurrió un error al cargar las imágenes. Intentá de nuevo.",
        );
    } finally {
        btnLoad.disabled = false;
    }
}

/**
 * Recibe el array que devuelve la API (cada objeto tiene una propiedad "url")
 * y crea una <img> por cada gato dentro de #gallery.
 */
function paintingGallery(cats) {
    gallery.innerHTML = ""; // limpiamos resultados anteriores

    cats.forEach((cat) => {
        const img = document.createElement("img");
        img.src = cat.url;
        img.alt = "Foto de un gato";
        img.loading = "lazy";
        gallery.appendChild(img);
    });
}

/** Muestra (o limpia, con texto vacío) un mensaje de estado arriba de la galería. */
function showStatus(texto) {
    statusMessage.textContent = texto;
}

// Eventos: cargar al hacer click en el botón, y también al abrir la página.
btnLoad.addEventListener("click", loadCats);
window.addEventListener("DOMContentLoaded", loadCats);
