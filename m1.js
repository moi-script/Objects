
// Map

//  Passing an Array to new Map()
// Create a Map and use Map.set()

const newMap = new Map(Object.entries({a : 'hello', b : 'world'}));
// map methods 
// set
// delete
// clear
// has 
// forEach
// entries
// keys
// values
// 

newMap.set('c', 'lol');
newMap.set('d', 'new');

console.log('Get A :: ', newMap.has('a'));
// console.log('New map :: ', newMap)


function printListMap(input) {
    input.forEach((val, key) => {
        console.log('Val :: ', val);
        console.log('Key :: ', key);

    })
}



// weakMap :: 

const wMap = new WeakMap() // strong for security purpose or object direct keys


const John = {name:"John", age:40};
const Paul = {name:"Paul", age:41};
const Ringo = {name:"Ringo", age:42};
const George = {name:"George", age:43};

function track(visitor) {
  let count = wMap.get(visitor) || 0;
  count++;
  wMap.set(visitor, count);
  text += visitor.name + ", age " + visitor.age + ", has visited " + count + " time(s).<br>";
}


const maps = new Map(Object.entries({a : 'visit', b : 'us'}));

// get
// set
// delete
// has



function newTrackMap(visitor) {
    let count = maps.get(visitor) || 0;
    count++;

    maps.set(visitor, count);
    console.log('Map detail ::', maps);
    console.log('count detail', maps.get(visitor))
}

newTrackMap('v')


// const letters = new Set(["a","b","c"]);