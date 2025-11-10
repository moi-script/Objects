
// Object.create -> creates new object using the existing object as the prototype
// -> reference the same prototype
// -> newly created object can init data at the same time get from the other data

// main_obj -----> ref_obj


// newTest.printName = function() {
//     console.log(`This is the name :: ${this.name}`); // will work since the prototype is the same.
// }


const testCreate = {
    name : 'JohnDoe',
    construct : function(...args) { // flexible data initiation using params 
        let data = {};

        args.forEach((val, key) => {
            data[val] = key; // keys/value
        })
        this.paramObject = data;
    }   
}
// const newTest = Object.create(testCreate); // Object.create(proto, propertiesObject)
// testCreate.construct('name', 'age', 'address');
// newTest.age = 30;
// console.log('New constructed data :: ', newTest.paramObject)
// newTest.printName(); 


// const a = {
//     z : 'z'
// }

// function Z() {
//     console.log('res', this);
// }



// call, apply, bind
// prototype
// new

function Test(a, b) {
    this.a = a;
    this.b = b;
}

NewTest.prototype.getVal = function () {
    console.log('A : ', this.a);
    console.log('B : ', this.b);
}

function NewTest(a, b) {
    Test.call(this, a, b);
}
// console.log(new NewTest('hello', 'world'));



function no() {
    console.log('No');
}

no.prototype.a = 'hello';

console.log(new no()); // wont show anything
console.log(new no().a); //showed a = hello
