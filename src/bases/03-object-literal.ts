const ironman = {
    firstName: 'Tony',
    lastName: 'Stark',
    age: 45,
    address: {
        postalCode: 'ABC123',
        city: 'New York'
    }
}

//const spiderman = {...ironman};

const spiderman = structuredClone(ironman);

spiderman.firstName = 'Peter';
spiderman.lastName  = 'Parker';
spiderman.age       = 22;


console.log(ironman, spiderman);

//Practica

type Product = {
    id: number,
    name: string,
    price: number,
    stock: number
}

const product1: Product = {
    id: 6,
    name: 'Galletas',
    price: 99,
    stock: 3
}
 
const product2: Product = {
    id: 8,
    name: 'Chocolate',
    price: 80,
    stock: 5
}

type Order = {
    id: number,
    products: Product[]
}

const order1: Order = {
    id: 3,
    products: [{ id: 1, name: 'Tostadas', price: 16, stock: 5 },
        { id: 2, name: 'Pollo', price: 100, stock: 6 },
        { id: 3, name: 'Arroz', price: 150, stock: 4 },
    ]
}

function calculateTotal(order: Order): number {
    let total: number = 0;
    const discount: number = 20;
    order.products.forEach(element => {
        total += element.price * element.stock;
    });
    if(total > 200) {
           total = total - (total * (discount / 100));
    }  

    return total;
}

console.log(calculateTotal(order1));

function productsExpensive(product: Product[]): Product[] {
    return product.filter(p => p.price > 100);
}

console.log(productsExpensive(order1.products));

function thereStock(product: Product): boolean {
    return product.stock > 0;
}

console.log(thereStock(product2));

function addProduct(order: Order, product: Product): Order {
    return {
        ...order,
        products: [...order.products, product]
    };
}

console.log(addProduct(order1, product1));

function productMoreExpensive(product: Product[]): Product | null {
    if(product.length ===0 ) return null;
    let mostExpansive = product[0];

    product.forEach(element => {
        if(element.price > mostExpansive.price){
            mostExpansive = element ;
        }
    });

    return mostExpansive;
}

console.log(productMoreExpensive(order1.products));

//Practica 2

const person = {
    name: 'Daniel',
    age: 18
};

function isAMinor(person: { name: string, age: number}): boolean {
    return person.age >= 18
}

console.log(isAMinor(person));

//3

const product = {
    name: 'Mouse',
    price: 250,
    discount: 20
};

function finalPrice(product : {  name: string, price: number, discount: number }): number {
    return product.price - (product.price * (product.discount / 100));
}

console.log(finalPrice(product));

//4

const estudent = {
    name: 'Lucia',
    score: 50
};

function getStatus(estudent: { name: string, score: number}): string {
    let result: string = '';

    if(estudent.score >= 60) {65
        result = 'Aprobado';
    } else if (estudent.score < 60) {
        result = 'Reprobado';
    } else {
        result = 'Nota no identificada';
    }

    return result;
}

console.log(getStatus(estudent));

//5

const configuration = {
    darkMode: true,
    notifications: false,
    sound: false,
    ubication: false
};

function counterActivates(config: Record<string, boolean>): number {
    return Object.values(config).filter(Boolean).length;
}

console.log(counterActivates(configuration));

//6

const user = {
    username: 'admin',
    password: '1234',
    active: false
};

function login( usuario: { username: string, password: string, active: boolean }): boolean {
    let isActive: boolean = false;

    if(usuario.password === '1234' && usuario.active) {
        return !isActive
    }

    return isActive
};

console.log(login(user));

//7

const cart = {
    products: [
        { name: 'Mouse', price: 50, amount: 5 },
        { name: 'Teclado', price: 100, amount: 1 },
        { name: 'Monitor', price: 300, amount: 2 }
    ]
};

function calculateTotalCart( cart: { products: { name: string, price: number, amount: number }[] }): number {
    let total: number = 0;
    cart.products.forEach(element => {
        total += element.amount * element.price;
    });

    return total
}

console.log(calculateTotalCart(cart));

//8

const inventory = {
    products: [
        { name: 'Laptop', stock: 5 },
        { name: 'Mouse', stock: 4 },
        { name: 'Teclado', stock: 0 }
    ]
};

function searchByProducts ( inventory: { products: { name: string, stock: number }[] }, name: string ) {
    return inventory.products.filter(p => p.name === name);
}

console.log(searchByProducts(inventory, 'Migración'));

function isAvailable( inventory: { products: { name: string, stock: number }[] }, name: string ): boolean {
    return inventory.products.some(p => p.name === name && p.stock > 0)
}

console.log(isAvailable(inventory, 'Teclado'));

//9

const userSystem = {
    name: 'Daniel',
    rol: 'hola'
};

function getPermission( userSystem: { name: string, rol: string } ): string {
    const messageAdmin: string = 'Acceso Total';
    const messageEditor: string = 'Puede editar contenido';
    const messageUser: string = 'Puede ver contenido';
    const messageOther: string = 'Rol no encontrado';
    
    if(userSystem.rol === 'admin') {
        return messageAdmin
    }else if(userSystem.rol === 'editor') {
        return messageEditor
    }else if (userSystem.rol === 'user') {
        return messageUser
    } else {
        return messageOther
    }
}

console.log(getPermission(userSystem));

//10

const points = {
    ana: 10,
    carlos: 15,
    lucia: 20
};

function addPoints(points: Record<string, number>): number {
    return Object.values(points).reduce((total, point) => total + point, 0 );
}

console.log(addPoints(points));

//11

const ranking = {
    ana: 10,
    carlos: 35,
    lucia: 25,
    pedro: 40
};

function getWinner(ranking: Record< string, number >): string {
    const results = Object.entries(ranking);

    const [nameWinner] = results.reduce(([name, points], [currentName, currentPoint]) => {
        if(currentPoint > points) {
            return [currentName, currentPoint];
        }

        return [name, points];
    });

    return nameWinner
}

console.log(getWinner(ranking));


//12

const sale = {
    lunes: 100,
    martes: 250,
    miercoles: 180,
    jueves: 300,
    viernes:150
};

