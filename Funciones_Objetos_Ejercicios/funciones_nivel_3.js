// Day 7: Functions
// Exercises: Level 3

// --- Helper interno reusado por varios ejercicios de colores ---
function hexaColor() {
    const numero = Math.floor(Math.random() * 0xffffff);
    return `#${numero.toString(16).padStart(6, "0")}`;
}

function rgbColor() {
    const canal = () => Math.floor(Math.random() * 256);
    return `rgb(${canal()},${canal()},${canal()})`;
}

// 1. userIdGeneratedByUser: en el navegador se usa prompt() para pedir los
// dos datos (cantidad de caracteres y cantidad de ids). prompt() no existe
// en Node, así que separamos la lógica ("core", testeable) de la entrada
// de datos (solo funciona en un navegador).
function generarIds(totalCaracteres, totalIds) {
    const caracteres =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const ids = [];
    for (let i = 0; i < totalIds; i++) {
        let id = "";
        for (let j = 0; j < totalCaracteres; j++) {
            id += caracteres[Math.floor(Math.random() * caracteres.length)];
        }
        ids.push(id);
    }
    return ids;
}

// Versión "tal cual" del enunciado, para correr en la consola del navegador:
function userIdGeneratedByUser() {
    const totalCaracteres = Number(
        prompt("¿Cuántos caracteres debe tener cada id?"),
    );
    const totalIds = Number(prompt("¿Cuántos ids querés generar?"));
    return generarIds(totalCaracteres, totalIds).join("\n");
}

// 2. Genera un color RGB aleatorio.
function rgbColorGenerator() {
    return rgbColor();
}

// 3. Array de N colores hexadecimales aleatorios.
function arrayOfHexaColors(cantidad) {
    return Array.from({ length: cantidad }, hexaColor);
}

// 4. Array de N colores RGB aleatorios.
function arrayOfRgbColors(cantidad) {
    return Array.from({ length: cantidad }, rgbColor);
}

// 5. Convierte un color hexadecimal a RGB.
function convertHexaToRgb(hexa) {
    const limpio = hexa.replace("#", "");
    const r = parseInt(limpio.substring(0, 2), 16);
    const g = parseInt(limpio.substring(2, 4), 16);
    const b = parseInt(limpio.substring(4, 6), 16);
    return `rgb(${r},${g},${b})`;
}

// 6. Convierte un color RGB a hexadecimal.
function convertRgbToHexa(rgb) {
    const [r, g, b] = rgb.match(/\d+/g).map(Number);
    const aHexa = (n) => n.toString(16).padStart(2, "0");
    return `#${aHexa(r)}${aHexa(g)}${aHexa(b)}`;
}

// 7. Genera cualquier cantidad de colores hexa o rgb.
// Si se pide 1 solo color devuelve el string; si se piden varios, un array.
function generateColors(tipo, cantidad) {
    const generador = tipo === "rgb" ? rgbColor : hexaColor;
    if (cantidad === 1) return generador();
    return Array.from({ length: cantidad }, generador);
}

// 8. Mezcla (shuffle) un array sin modificar el original (algoritmo Fisher-Yates).
function shuffleArray(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

// 9. Factorial de un número entero no negativo.
function factorial(n) {
    if (n < 0) return undefined;
    if (n === 0) return 1;
    let resultado = 1;
    for (let i = 2; i <= n; i++) resultado *= i;
    return resultado;
}

// 10. Verifica si un valor está "vacío" (string, array, objeto, null o undefined).
function isEmpty(valor) {
    if (valor === null || valor === undefined) return true;
    if (typeof valor === "string" || Array.isArray(valor))
        return valor.length === 0;
    if (typeof valor === "object") return Object.keys(valor).length === 0;
    return false;
}

// 11. Suma cualquier cantidad de argumentos.
function sum(...numeros) {
    return numeros.reduce((acc, n) => acc + n, 0);
}

// 12. Suma los items de un array, validando que todos sean números.
function sumOfArrayItems(array) {
    const todosNumeros = array.every((item) => typeof item === "number");
    if (!todosNumeros) return "El array debe contener solo números";
    return array.reduce((acc, n) => acc + n, 0);
}

// 13. Promedio de un array, validando que todos sean números.
function average(array) {
    const todosNumeros = array.every((item) => typeof item === "number");
    if (!todosNumeros) return "El array debe contener solo números";
    return array.reduce((acc, n) => acc + n, 0) / array.length;
}

// 14. Modifica el quinto elemento del array (lo pasa a mayúsculas).
// Si el array tiene menos de cinco elementos devuelve 'Not Found'.
function modifyArray(array) {
    if (array.length < 5) return "Not Found";
    const copia = [...array];
    copia[4] = copia[4].toUpperCase();
    return copia;
}

// 15. Verifica si un número es primo.
function isPrime(numero) {
    if (numero < 2) return false;
    for (let i = 2; i <= Math.sqrt(numero); i++) {
        if (numero % i === 0) return false;
    }
    return true;
}

// 16. Verifica que todos los items de un array sean únicos.
function allUnique(array) {
    return new Set(array).size === array.length;
}

// 17. Verifica que todos los items de un array sean del mismo tipo de dato.
function sameDataType(array) {
    return array.every((item) => typeof item === typeof array[0]);
}

// 18. Verifica si un nombre es válido como variable de JavaScript
// (letras, dígitos, _ y $; no puede empezar con un dígito).
function isValidVariable(nombre) {
    return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(nombre);
}

// 19. Devuelve 7 números aleatorios únicos entre 0 y 9.
function sevenRandomNumbers() {
    const numeros = new Set();
    while (numeros.size < 7) {
        numeros.add(Math.floor(Math.random() * 10));
    }
    return [...numeros];
}

// 20. Copia el array de países y devuelve la copia invertida,
// sin tocar el array original.
function reverseCountries(countries) {
    return [...countries].reverse();
}

// Pruebas rápidas
console.log("--- 1. userIdGeneratedByUser (versión testeable) ---");
console.log(generarIds(5, 3));

console.log("--- 2. rgbColorGenerator ---");
console.log(rgbColorGenerator());

console.log("--- 3 y 4. arrayOfHexaColors / arrayOfRgbColors ---");
console.log(arrayOfHexaColors(3));
console.log(arrayOfRgbColors(3));

console.log("--- 5 y 6. convertHexaToRgb / convertRgbToHexa ---");
console.log(convertHexaToRgb("#ff0000")); // rgb(255,0,0)
console.log(convertRgbToHexa("rgb(255,0,0)")); // #ff0000

console.log("--- 7. generateColors ---");
console.log(generateColors("hexa", 3));
console.log(generateColors("hexa", 1));
console.log(generateColors("rgb", 3));
console.log(generateColors("rgb", 1));

console.log("--- 8. shuffleArray ---");
console.log(shuffleArray([1, 2, 3, 4, 5]));

console.log("--- 9. factorial ---");
console.log(factorial(5)); // 120

console.log("--- 10. isEmpty ---");
console.log(isEmpty("")); // true
console.log(isEmpty([1])); // false
console.log(isEmpty({})); // true

console.log("--- 11. sum ---");
console.log(sum(1, 2, 3)); // 6

console.log("--- 12 y 13. sumOfArrayItems / average ---");
console.log(sumOfArrayItems([1, 2, 3])); // 6
console.log(average([1, 2, 3])); // 2
console.log(average([1, 2, "3"])); // mensaje de error

console.log("--- 14. modifyArray ---");
console.log(
    modifyArray(["Avocado", "Tomato", "Potato", "Mango", "Lemon", "Carrot"]),
);
console.log(modifyArray(["Google", "Facebook", "Apple", "Amazon"]));

console.log("--- 15. isPrime ---");
console.log(isPrime(7), isPrime(8)); // true false

console.log("--- 16 y 17. allUnique / sameDataType ---");
console.log(allUnique([1, 2, 3])); // true
console.log(allUnique([1, 2, 2])); // false
console.log(sameDataType([1, 2, 3])); // true
console.log(sameDataType([1, "2", 3])); // false

console.log("--- 18. isValidVariable ---");
console.log(isValidVariable("nombre_1")); // true
console.log(isValidVariable("1nombre")); // false

console.log("--- 19. sevenRandomNumbers ---");
console.log(sevenRandomNumbers());

console.log("--- 20. reverseCountries ---");
const paises = ["Paraguay", "Argentina", "Brasil"];
console.log(reverseCountries(paises));
console.log(paises); // el original queda intacto

module.exports = {
    generarIds,
    rgbColorGenerator,
    arrayOfHexaColors,
    arrayOfRgbColors,
    convertHexaToRgb,
    convertRgbToHexa,
    generateColors,
    shuffleArray,
    factorial,
    isEmpty,
    sum,
    sumOfArrayItems,
    average,
    modifyArray,
    isPrime,
    allUnique,
    sameDataType,
    isValidVariable,
    sevenRandomNumbers,
    reverseCountries,
};
