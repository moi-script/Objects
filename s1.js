const letters = new Set(['a',"b","c"]);

// get
// set
// has
// size
// forEach
// values
// keys
// entries
// 
console.log('Letters :: ', letters.entries());


const testObj = { a : 'Hello', b : 'world'};

// console.log('Test object :: ', {...testObj, ['k'] : 100});


function objectGenerator(input) {
    let objs = {}
    for(let i = 0; i<10; i++){
        objs[`${i}`] = {...input, [`${i}`] : i} // not expected to do 
    }
    return objs;
}



console.log('Object :: ', objectGenerator(testObj))

