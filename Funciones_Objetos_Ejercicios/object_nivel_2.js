// Day 8: Objects
// Exercises: Level 3

// 1. personAccount: objeto literal con propiedades y métodos
const personAccount = {
    firstName: "Gonzalo",
    lastName: "Cubilla",
    incomes: [], // cada item: { monto, descripcion }
    expenses: [], // cada item: { monto, descripcion }

    addIncome(monto, descripcion) {
        this.incomes.push({ monto, descripcion });
    },

    addExpense(monto, descripcion) {
        this.expenses.push({ monto, descripcion });
    },

    totalIncome() {
        return this.incomes.reduce(
            (acumulado, item) => acumulado + item.monto,
            0,
        );
    },

    totalExpense() {
        return this.expenses.reduce(
            (acumulado, item) => acumulado + item.monto,
            0,
        );
    },

    accountBalance() {
        return this.totalIncome() - this.totalExpense();
    },

    accountInfo() {
        return `${this.firstName} ${this.lastName} - Balance actual: ${this.accountBalance()}`;
    },
};

// Datos de users y products, tal como aparecen en el enunciado
const users = [
    {
        _id: "ab12ex",
        username: "Alex",
        email: "alex@alex.com",
        password: "123123",
        createdAt: "08/01/2020 9:00 AM",
        isLoggedIn: false,
    },
    {
        _id: "fg12cy",
        username: "Asab",
        email: "asab@asab.com",
        password: "123456",
        createdAt: "08/01/2020 9:30 AM",
        isLoggedIn: true,
    },
    {
        _id: "zwf8md",
        username: "Brook",
        email: "brook@brook.com",
        password: "123111",
        createdAt: "08/01/2020 9:45 AM",
        isLoggedIn: true,
    },
    {
        _id: "eefamr",
        username: "Martha",
        email: "martha@martha.com",
        password: "123222",
        createdAt: "08/01/2020 9:50 AM",
        isLoggedIn: false,
    },
    {
        _id: "ghderc",
        username: "Thomas",
        email: "thomas@thomas.com",
        password: "123333",
        createdAt: "08/01/2020 10:00 AM",
        isLoggedIn: false,
    },
];

const products = [
    {
        _id: "eedfcf",
        name: "mobile phone",
        description: "Huawei Honor",
        price: 200,
        ratings: [
            { userId: "fg12cy", rate: 5 },
            { userId: "zwf8md", rate: 4.5 },
        ],
        likes: [],
    },
    {
        _id: "aegfal",
        name: "Laptop",
        description: "MacPro: System Darwin",
        price: 2500,
        ratings: [],
        likes: ["fg12cy"],
    },
    {
        _id: "hedfcg",
        name: "TV",
        description: "Smart TV:Procaster",
        price: 400,
        ratings: [{ userId: "fg12cy", rate: 5 }],
        likes: ["fg12cy"],
    },
];

// 2. signUp / signIn

// Registra un usuario nuevo. Si el email ya existe, avisa que ya tiene cuenta.
function signUp(users, nuevoUsuario) {
    const yaExiste = users.some((u) => u.email === nuevoUsuario.email);
    if (yaExiste) {
        return `El usuario con email ${nuevoUsuario.email} ya tiene una cuenta.`;
    }
    users.push({ ...nuevoUsuario, isLoggedIn: false });
    return `Cuenta creada con éxito para ${nuevoUsuario.username}.`;
}

// Intenta iniciar sesión validando username y password.
function signIn(users, username, password) {
    const usuario = users.find((u) => u.username === username);
    if (!usuario) return "Usuario no encontrado.";
    if (usuario.password !== password) return "Contraseña incorrecta.";
    usuario.isLoggedIn = true;
    return `${usuario.username} inició sesión correctamente.`;
}

// 3. rateProduct / averageRating

// Agrega o actualiza la calificación de un usuario para un producto.
function rateProduct(products, productId, userId, rate) {
    const producto = products.find((p) => p._id === productId);
    if (!producto) return "Producto no encontrado.";

    const calificacionExistente = producto.ratings.find(
        (r) => r.userId === userId,
    );
    if (calificacionExistente) {
        calificacionExistente.rate = rate;
    } else {
        producto.ratings.push({ userId, rate });
    }
    return producto;
}

// Calcula el promedio de calificaciones de un producto.
function averageRating(product) {
    if (product.ratings.length === 0) return 0;
    const suma = product.ratings.reduce((acc, r) => acc + r.rate, 0);
    return suma / product.ratings.length;
}

// 4. likeProduct: agrega el like si no existe, lo quita si ya estaba.
function likeProduct(products, productId, userId) {
    const producto = products.find((p) => p._id === productId);
    if (!producto) return "Producto no encontrado.";

    const yaLeDioLike = producto.likes.includes(userId);
    if (yaLeDioLike) {
        producto.likes = producto.likes.filter((id) => id !== userId);
    } else {
        producto.likes.push(userId);
    }
    return producto;
}

// Pruebas rápidas
console.log("--- 1. personAccount ---");
personAccount.addIncome(1000, "Sueldo");
personAccount.addIncome(200, "Freelance");
personAccount.addExpense(300, "Alquiler");
console.log(personAccount.totalIncome()); // 1200
console.log(personAccount.totalExpense()); // 300
console.log(personAccount.accountBalance()); // 900
console.log(personAccount.accountInfo());

console.log("--- 2. signUp / signIn ---");
console.log(
    signUp(users, {
        _id: "hh99zz",
        username: "Gonzalo",
        email: "gonzalo@gdigital.com.py",
        password: "abc123",
        createdAt: "08/29/2026",
    }),
);
console.log(
    signUp(users, { username: "Alex", email: "alex@alex.com", password: "x" }),
); // ya existe
console.log(signIn(users, "Gonzalo", "abc123")); // correcto
console.log(signIn(users, "Gonzalo", "mala")); // contraseña incorrecta

console.log("--- 3. rateProduct / averageRating ---");
rateProduct(products, "aegfal", "eefamr", 4);
console.log(averageRating(products.find((p) => p._id === "aegfal"))); // 4
console.log(averageRating(products.find((p) => p._id === "eedfcf"))); // (5+4.5)/2 = 4.75

console.log("--- 4. likeProduct ---");
console.log(likeProduct(products, "eedfcf", "eefamr").likes); // agrega el like
console.log(likeProduct(products, "eedfcf", "eefamr").likes); // se lo quita (toggle)

module.exports = {
    personAccount,
    users,
    products,
    signUp,
    signIn,
    rateProduct,
    averageRating,
    likeProduct,
};
