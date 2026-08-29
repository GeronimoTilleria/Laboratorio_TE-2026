// Day 7: Functions
// Exercises: Level 2

// 1. Linear equation: ax + by + c = 0.
// Con dos incógnitas (x e y) el sistema tiene infinitas soluciones sin más
// datos, así que -siguiendo el enunciado clásico de este ejercicio- se
// asume y = 1 para poder despejar x con una sola incógnita: ax + b + c = 0.
function solveLinEquation(a, b, c) {
    return (-1 * (b + c)) / a;
}

// 2. Quadratic equation: ax^2 + bx + c = 0. Devuelve un Set con las raíces
// reales (0, 1 o 2 valores según el discriminante).
function solveQuadEquation(a, b, c) {
    if (!a) return new Set([0]); // sin coeficiente cuadrático no es una cuadrática real
    const discriminante = b * b - 4 * a * c;
    if (discriminante < 0) return new Set(); // no hay raíces reales
    if (discriminante === 0) {
        return new Set([-b / (2 * a)]);
    }
    const raiz = Math.sqrt(discriminante);
    const x1 = (-b + raiz) / (2 * a);
    const x2 = (-b - raiz) / (2 * a);
    return new Set([x1, x2]);
}

// 3. Imprime cada valor del array.
function printArray(array) {
    array.forEach((valor) => console.log(valor));
}

// 4. Muestra la fecha/hora actual como MM/DD/YYYY HH:MM.
function showDateTime() {
    const fecha = new Date();
    const dosDigitos = (n) => String(n).padStart(2, "0");

    const mes = dosDigitos(fecha.getMonth() + 1);
    const dia = dosDigitos(fecha.getDate());
    const anio = fecha.getFullYear();
    const horas = dosDigitos(fecha.getHours());
    const minutos = dosDigitos(fecha.getMinutes());

    const resultado = `${mes}/${dia}/${anio} ${horas}:${minutos}`;
    console.log(resultado);
    return resultado;
}

// 5. Intercambia dos valores (no puede modificar las variables originales
// del que llama porque los números se pasan por valor; devuelve el par ya
// intercambiado).
function swapValues(x, y) {
    [x, y] = [y, x];
    console.log(`x => ${x}, y => ${y}`);
    return [x, y];
}

// 6. Invierte un array sin usar el método reverse().
function reverseArray(array) {
    const invertido = [];
    for (let i = array.length - 1; i >= 0; i--) {
        invertido.push(array[i]);
    }
    return invertido;
}

// 7. Capitaliza cada string de un array.
function capitalizeArray(array) {
    return array.map(
        (palabra) => palabra.charAt(0).toUpperCase() + palabra.slice(1),
    );
}

// 8 y 9 comparten un array "de trabajo" sobre el que agregan/quitan items.
let frutas = ["banana", "naranja", "mango", "limon"];

function addItem(item) {
    frutas.push(item);
    return frutas;
}

function removeItem(index) {
    frutas.splice(index, 1);
    return frutas;
}

// 10. Suma todos los números del 1 al n (rango).
function sumOfNumbers(n) {
    let total = 0;
    for (let i = 1; i <= n; i++) total += i;
    return total;
}

// 11. Suma todos los números impares del 1 al n.
function sumOfOdds(n) {
    let total = 0;
    for (let i = 1; i <= n; i++) if (i % 2 !== 0) total += i;
    return total;
}

// 12. Suma todos los números pares del 1 al n.
function sumOfEven(n) {
    let total = 0;
    for (let i = 1; i <= n; i++) if (i % 2 === 0) total += i;
    return total;
}

// 13. Cuenta cuántos pares e impares hay entre 0 y n (inclusive).
function evensAndOdds(n) {
    let pares = 0;
    let impares = 0;
    for (let i = 0; i <= n; i++) {
        if (i % 2 === 0) pares++;
        else impares++;
    }
    console.log(`The number of odds are ${impares}.`);
    console.log(`The number of evens are ${pares}.`);
    return { pares, impares };
}

// 14. Suma cualquier cantidad de argumentos (rest parameters).
function sum(...numeros) {
    return numeros.reduce((acumulado, actual) => acumulado + actual, 0);
}

// 15. Genera una IP aleatoria tipo 192.168.1.5
function randomUserIp() {
    const octeto = () => Math.floor(Math.random() * 256);
    return `${octeto()}.${octeto()}.${octeto()}.${octeto()}`;
}

// 16. Genera una dirección MAC aleatoria tipo 00:1B:44:11:3A:B7
function randomMacAddress() {
    const grupo = () =>
        Math.floor(Math.random() * 256)
            .toString(16)
            .padStart(2, "0")
            .toUpperCase();
    return Array.from({ length: 6 }, grupo).join(":");
}

// 17. Genera un color hexadecimal aleatorio tipo #ee33df
function randomHexaNumberGenerator() {
    const numero = Math.floor(Math.random() * 0xffffff);
    return `#${numero.toString(16).padStart(6, "0")}`;
}

// 18. Genera un id de 7 caracteres alfanuméricos, tipo 41XTDbE
function userIdGenerator() {
    const caracteres =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let id = "";
    for (let i = 0; i < 7; i++) {
        id += caracteres[Math.floor(Math.random() * caracteres.length)];
    }
    return id;
}

// Pruebas rápidas
console.log("--- 1. solveLinEquation ---");
console.log(solveLinEquation(2, 3, 1)); // (2x + 3 + 1 = 0) -> x = -2

console.log("--- 2. solveQuadEquation ---");
console.log(solveQuadEquation()); // Set(1) { 0 }
console.log(solveQuadEquation(1, 4, 4)); // Set(1) { -2 }
console.log(solveQuadEquation(1, -1, -2)); // Set(2) { 2, -1 }
console.log(solveQuadEquation(1, 7, 12)); // Set(2) { -3, -4 }
console.log(solveQuadEquation(1, 0, -4)); // Set(2) { 2, -2 }
console.log(solveQuadEquation(1, -1, 0)); // Set(2) { 1, 0 }

console.log("--- 3. printArray ---");
printArray([1, 2, 3]);

console.log("--- 4. showDateTime ---");
showDateTime();

console.log("--- 5. swapValues ---");
swapValues(3, 4);

console.log("--- 6. reverseArray ---");
console.log(reverseArray([1, 2, 3, 4, 5]));
console.log(reverseArray(["A", "B", "C"]));

console.log("--- 7. capitalizeArray ---");
console.log(capitalizeArray(["hello", "world"]));

console.log("--- 8 y 9. addItem / removeItem ---");
console.log(addItem("pera"));
console.log(removeItem(0));

console.log("--- 10, 11, 12. sumOfNumbers / sumOfOdds / sumOfEven ---");
console.log(sumOfNumbers(5)); // 15
console.log(sumOfOdds(10)); // 25
console.log(sumOfEven(10)); // 30

console.log("--- 13. evensAndOdds ---");
evensAndOdds(100);

console.log("--- 14. sum ---");
console.log(sum(1, 2, 3)); // 6
console.log(sum(1, 2, 3, 4)); // 10

console.log("--- 15, 16, 17, 18 ---");
console.log(randomUserIp());
console.log(randomMacAddress());
console.log(randomHexaNumberGenerator());
console.log(userIdGenerator());

module.exports = {
    solveLinEquation,
    solveQuadEquation,
    printArray,
    showDateTime,
    swapValues,
    reverseArray,
    capitalizeArray,
    addItem,
    removeItem,
    sumOfNumbers,
    sumOfOdds,
    sumOfEven,
    evensAndOdds,
    sum,
    randomUserIp,
    randomMacAddress,
    randomHexaNumberGenerator,
    userIdGenerator,
};
