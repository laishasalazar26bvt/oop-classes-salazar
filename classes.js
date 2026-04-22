class rectangle {
    constructor(width, name, height) {
        this.width = width;
        this.name = name;
        this.height = height;
    }
    area() {
        return this.width * this.height;
    }
    perimeter() {
        return 2 * (this.width + this.height);
    }
    isSquare() {
        return this.width === this.height;
    }
    logArea() {
        console.log('rectagle area is ' + this.area());
    }

}
const square = new rectangle(10, "Square 1", 10);
console.log(square);
console.log(square.area());
console.log(square.perimeter());
console.log(square.isSquare());
----------------------------------------------
//class inheritance
class shape {
    constructor(name) {
        this.name = name;
    }
    logName() {
        console.log('shape name is ' + this.name);
    }
}
class rectagle extends shape {
    constructor(width, name, height) {
        super(name);//this calls the constructor of the parent class (shape) and passes the name parameter to it, allowing the rectagle class to inherit the name property from the shape class.
        this.width = width;
        this.height = height;
    }
}
class circle extends shape {
    constructor(radius, name) {
        super(name);
        this.radius = radius;
    }
    logName() {
        console.log('circle name is ' + this.name);
    }
}
const rectagle1 = new rectagle(10, "rectagle 1", 20);
rectagle1.logName();
const circle1 = new circle(5, "circle 1");
----------------------------------------------
//static methods 
class rectangle {
    constructor(width, name, height) {
        this.width = width;
        this.name = name;
        this.height = height;
    }
    area() {
        
        return this.width * this.height;
    }
    static getClass() {
        return this.constructor.name;
    }
}

const rectagle1 = new rectangle(10, "rectagle 1", 20);
console.log(rectangle.getClass());
-----------------------------------------------
class App{
    constructor(){
        this.serverName = "localhost";
        document 
            .querySelector(button)
            .addEventListener('click', this.getServerName.bind(this));
    }
    getServerName(){
       console.log(this.serverName);
    }
}
const app = new App();
app.getServerName();
------------------------------------------------
class person {
    constructor(name, lastName) {
        this._name = name;
        this._lastName = lastName;
    }
    get name() {
        return this.capitalizedFirst(this._name);
    }
    set name(value) {
        this._name = value;
    }
     get lastName() {
        return this.capitalizedFirst(this._lastName);
    }
    set lastName(value) {
        this._lastName = value;
    }
    capitalizedFirst(value) {
        return this._name.charAt(0).toUpperCase() + this._name.slice(1);
        
    }
    get fullName() {
        return this.name + " " + this.lastName;
    }
}
const person1 = new person("John", "Doe");
console.log(person1.firstName);
person1.firstName = "Jane";
person1.lastName = "Smith";
console.log(person1);
console.log(person1.fullName);

------------------------------------------------
function createPerson(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
    Object.defineProperties(this, {
        firstName: {
            get: function() {
                return this.capitalizedFirst(this._firstName);
            },
            set: function(value) {
                this._firstName = value;
            }
        },
        lastName: {
            get: function() {
                return this.capitalizedFirst(this._lastName);
            },
            set: function(value) {
                this._lastName = value;
            }
        },
        fullName: {
            get: function() {
                return this.firstName + " " + this.lastName;
            }
        }
    });
    this._firstName = firstName;
    this._lastName = lastName;
}

createPerson.prototype.capitalizedFirst = function(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
};
const personObj = {
    firstName: "john",
    lastName: "doe"

    get firstName() {
        return this.capitalizedFirst(this._firstName);
    },
    set firstName(value) {  
        this._firstName = value;
    },
    get lastName() {
        return this.capitalizedFirst(this._lastName);
    },
    set lastName(value) {
        this._lastName = value;
    },
    get fullName() {
        return this.firstName + " " + this.lastName;
    }
}

const person1 = new createPerson("john", "doe");
console.log(person1.firstName);
console.log(person1.lastName);

const person2 = Object.create(personObj);
---------------------------------------------------------
//private properties and methods
class wallet {
    constructor() {
        this._balance = 0;
        this._transtactions = [];
    }
   deposite(amount) {
    this._balance += amount;
    this._proccessDeposite(amount);
    }
    withdraw(amount) {
        if (amount > this._balance) {
            console.log('Insufficient balance');
            return;
        }
        this._proccessWithdraw(amount);
        this._balance -= amount;
    }
    _proccessDeposite(amount) {
        console.log(`deposite ${amount} processed`);
        this._transtactions.push({ 
            type: 'deposite',
             amount: amount
        });
    
    }
    _proccessWithdraw(amount) {
        console.log(`withdraw ${amount} processed`);
        this._transtactions.push({ 
            type: 'withdraw',
             amount: amount
        });
    
    }
    get balance() {
        return this._balance;
    }
    get transactions() {
        return this._transtactions;
    }
}
const myWallet = new wallet();
myWallet.deposite(100);
console.log(myWallet.balance);
myWallet.withdraw(30);
console.log(myWallet.balance);
----------------------------------------------------------
class wallet {
    #balance = 0;
    #transtactions = [];
   deposite(amount) {
    this.#balance += amount;
    this.#proccessDeposite(amount);
    }
    withdraw(amount) {
        if (amount > this.#balance) {
            console.log('Insufficient balance');
            return;
        }
        this.#proccessWithdraw(amount);
        this.#balance -= amount;
    }
    #proccessDeposite(amount) {
        console.log(`deposite ${amount} processed`);
        this.#transtactions.push({ 
            type: 'deposite',
             amount: amount
        });
    
    }
    #proccessWithdraw(amount) {
        console.log(`withdraw ${amount} processed`);
        this.#transtactions.push({ 
            type: 'withdraw',
             amount: amount
        });
    
    }
    get balance() {
        return this.#balance;
    }
    get transactions() {
        return this.#transtactions;
    }
}
const myWallet = new wallet();
console.log(myWallet.balance);
wallet.deposite(100);
wallet.#proccessWithdraw(30);
--------------------------------------------------
//flags and descriptors
math.PI = 3.14;
console.log(math.PI);
let descriptor = Object.getOwnPropertyDescriptor(Math, 'PI');
console.log(descriptor);

const rectObj = {
    name: "rectagle 1",
    width: 10,
    height: 20
};
descriptor = Object.getOwnPropertyDescriptor(rectObj, 'name'); 
console.log(descriptor);

Object.defineProperty(rectObj, 'name', {
    writable: false,
    configurable: false,
    enumerable: false
});
 rectObj.name = "new name";
 console.log(rectObj.name);
 delete rectObj.name;
 delete rectObj.width;

 for(let [key, value] in rectObj) {
    console.log(`${key}: ${value}`);
 }
 console.log(Object.getOwnPropertyDescriptors(rectObj));
 ---------------------------------------------------
 //stealing and freezing properties
 const rectObj = {
    name: "rectagle 1",
    width: 10,
    height: 20
};
Object.seal(rectObj);
rectObj.color = "red";
delete rectObj.name;
rectObj.width = 15;
console.log(rectObj);

let descriptors = Object.getOwnPropertyDescriptors(rectObj);

console.log(descriptors);

const circleObj = {
    name: "circle 1",
    radius: 5
};
Object.freeze(circleObj);

descriptors = Object.getOwnPropertyDescriptors(circleObj);

circleObj.color = "blue";
delete circleObj.name;
circleObj.name = "new name";

console.log(descriptors);

console.log('rect object is sealed: ' + Object.isSealed(rectObj));
console.log('circle object is frozen: ' + Object.isFrozen(circleObj));