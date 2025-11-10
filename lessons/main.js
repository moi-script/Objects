// Object.prototype.constructor -> nstance returns a reference to the constructor function 
// that created the instance object


// thee ways to initialize object
const test = {
    name : 'John Doe',
    greet : 'Hello world'
}
const testRes = Object.prototype.constructor({'test' : '100'});
const instanceObj = new Object({'name' : 'Roy'});

// console.log(test);
// console.log(testRes)
// console.log(instanceObj);
function prints() {
    console.log('Hello world');
}

const fn = Function.prototype;
// anonymous -> () => {} [arrow],  function () {}
// named -> function f1() {}
// constructor -> function P() {this.params }
// generator function * gen() {yield : something} 

const newFnObject = Object.prototype.constructor(Function.prototype); // shares ref ** 



const _initFn = Function.prototype; // just anonymous no way to create a function than other declaration


// const nums = new BigInt(10); // throw error not constructor
const nums = Object(BigInt);
console.log('Nuls : ',  nums(100));


const symbolObj = Object(Symbol("foo")); // same with symbol
console.log(symbolObj); // "object"