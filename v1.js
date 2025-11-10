// Objects Definitions


// new 
// Object.assign
// Object.create
// Object.fromEntries
//


const student = {
    name: 'John',
    age: 21,
    subj: 'Math'
}

const newStudent = Object.create(student);
const copyStudent = Object.assign(student);



// console.log(Object.getPrototypeOf(newStudent) === Object.getPrototypeOf(student)); // false
// console.log(Object.getPrototypeOf(copyStudent) === Object.getPrototypeOf(student)); // true

console.log('Copy student :: ', copyStudent.name);
console.log('New student :: ', newStudent);



const fruits = [
    ["apples", 300],
    ["pears", 900],
    ["bananas", 500]
];


// console.log('OBject.entries ::', Object.keys(Object.fromEntries(fruits)))

function getEntries(input) {
    return Object.entries(input);
}

function getFromEntries(input) {
    return Object.fromEntries(input);
}

function getKeys(input) {
    return Object.keys(Object.fromEntries(input));
}

function getValue(input) {
    return Object.values(Object.fromEntries(input));
}

// console.log('Value list :: ', getValue(fruits));
// console.log('Key list :: ', getKeys(fruits));
// console.log('Entries ::', getEntries(student));
// console.log('From entries :: ', getFromEntries([[1, 'A'], [2, 'B'], [3, 'C'], [4, 'D']]));



// Object Management 


// Object.defineProperty(object, property, descriptor)


// const student = {
//     name: 'John',
//     age: 21,
//     subj: 'Math'
// }



function addProp(obj, input) {
    Object.defineProperty(obj, 'new', {
        value: input,
        writable: true,
        enumerable: true,    // Property can be enumerated
        configurable: true  // Property can be reconfigured
    })
}

// console.log('Before students :: ', student);
// addProp(student, {assignments : 3, activity : 5, quiz : 10});






// Object.defineProperties(object, descriptors) // // Adding or changing object properties


const objs = {};
function changeProp(obj) {
    Object.defineProperties(obj, {
        property1: {
            value: 'Hello prop 1',
            writable: true,
        },
        property2: {
            value: "Hello prop 2",
            writable: false,
        },
        // etc. etc.
    });
    console.log('After object :: ', obj)
}

console.log('Before obj :: ', objs);

// try to make 
changeProp(objs)

// console.log('Obj prop :: ', objs.property1)





// Accessing a Property
// Object.getOwnPropertyDescriptor(object, property)


// console.log("getOwnPropertyDescriptor --> ", Object.getOwnPropertyDescriptor(objs, 'property1'))

// Accessing Properties
// Object.getOwnPropertyDescriptors(object)

// cnsole.log("getOwnPropertyDescriptors --> ", Object.getOwnPropertyDescriptors(objs))




// console.log('Object.getOwnPropertyNames(object) ->> ', Object.getOwnPropertyNames(objs));


// console.log('Get prototype :: ', Object.getPrototypeOf(objs));

// Object.create();


const newObjstoTes = Object.create(objs);


// console.log('Check prototyp ::', Object.getPrototypeOf(newObjstoTes) === objs); // true



// creat enew obj, config descript, converto to json



const testJsonDescriptor = {
    person: {
        value: {
            name: 'John Doe',
            age: 21,
        },
        enumerable : false
    }

}

const keysDes = Object.keys(testJsonDescriptor.person)
console.log(keysDes);