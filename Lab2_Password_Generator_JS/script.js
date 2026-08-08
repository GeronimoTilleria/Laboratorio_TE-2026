// Selección de elementos del DOM
const resultInput = document.getElementById("password-result");
const lengthInput = document.getElementById("length");
const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const generateBtn = document.getElementById("generate-btn");

// Definición de colecciones de caracteres
const UPPERCASE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE_CHARS = "abcdefghijklmnopqrstuvwxyz";
const NUMBER_CHARS = "0123456789";
const SYMBOL_CHARS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

// Función principal para generar la contraseña
function generatePassword() {
    const length = parseInt(lengthInput.value);
    let availableChars = "";
    let generatedPassword = "";

    // Evaluamos cuáles casillas están marcadas y concatenamos los caracteres
    if (uppercaseCheckbox.checked) availableChars += UPPERCASE_CHARS;
    if (lowercaseCheckbox.checked) availableChars += LOWERCASE_CHARS;
    if (numbersCheckbox.checked) availableChars += NUMBER_CHARS;
    if (symbolsCheckbox.checked) availableChars += SYMBOL_CHARS;

    // Validación; si el usuario desmarcó todas las casillas
    if (availableChars === "") {
        alert("Por favor, selecciona al menos un tipo de carácter.");
        return;
    }

    // Bucle para seleccionar caracteres aleatorios según la longitud elegida
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * availableChars.length);
        generatedPassword += availableChars[randomIndex];
    }

    // Mostramos la contraseña generada en el campo de texto
    resultInput.value = generatedPassword;
}

// Asignación del evento al botón
generateBtn.addEventListener("click", generatePassword);
