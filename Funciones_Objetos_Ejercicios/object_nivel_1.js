// Day 8: Objects
// Exercises: Level 1

// 1. Crear un objeto vacío llamado dog.
const dog = {};

// 2. Imprimir el objeto dog en consola.
console.log("--- 2. dog vacío ---");
console.log(dog);

// 3. Agregar las propiedades name, legs, color, age y el método bark
// (devuelve 'woof woof').
dog.name = "Firulais";
dog.legs = 4;
dog.color = "marrón";
dog.age = 3;
dog.bark = function () {
    return "woof woof";
};

console.log("--- 3. dog con propiedades ---");
console.log(dog);

// 4. Obtener los valores de name, legs, color, age y bark.
console.log("--- 4. valores individuales ---");
console.log(dog.name);
console.log(dog.legs);
console.log(dog.color);
console.log(dog.age);
console.log(dog.bark()); // 'woof woof'

// 5. Agregar nuevas propiedades: breed y el método getDogInfo.
dog.breed = "Labrador";
dog.getDogInfo = function () {
    return `${this.name} es un ${this.breed} de ${this.age} años, color ${this.color} y dice "${this.bark()}"`;
};

console.log("--- 5. dog con breed y getDogInfo ---");
console.log(dog.breed);
console.log(dog.getDogInfo());

module.exports = { dog };
