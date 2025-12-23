// // array single var multi data storage
// let fruits=['apple','mango','banana']

// // access starting index 0
// console.log(fruits[1]);

// let animal=new Array('lion','tiger','monkey')
// console.log(animal[2]);

// //adding an elements in array
// fruits.push('strawberry') //.push adds elements at last
// console.log(fruits);
// fruits.unshift('grapes') //.unshift adds elements at first
// console.log(fruits);


// // removing an element in array

// fruits.pop() // .pop removes elements from last
// console.log(fruits);
// fruits.shift() // .shift removes elements from first
// console.log(fruits);

// //replacing
// fruits[2]='aaaa'
// console.log(fruits);
// console.log(fruits.concat(animal));
// console.log(fruits.sort()); // arrange in alphabetical order
// console.log(fruits.reverse()); //will arrange from z-to-a order
// console.log(fruits.join('/')); // join with -, ., /
// console.log(fruits.indexOf('apple'));
// console.log(fruits.includes('apple'));

// // slice & splice
// let friends=['r','s','h','y']
// console.log(friends.slice(0,2)); //1 & 2 will be displayed ie. 'r' and 's'
// friends.splice(1,0,'sajan','kafle')
// console.log(friends);
// friends.splice(1,1,'sagar','kumar')
// console.log(friends);
// console.log(friends.length);
// console.log(friends.indexOf('kafle'));
// console.log(friends.lastIndexOf('kafle'));

// map, find, filter
let age=[2, 10, 40, 6, 80, 100, 120] // map prints one-by-one all data
let newAge=age.map((a)=> a+10)
console.log(newAge);

//displaying
newAge.map((a)=>console.log(a))


let filter=age.filter((a)=> a>20) // filter prints more than one data
console.log(filter);

let find=age.find((a)=> a>20) // find only gives 1st value 
console.log(find);

// classwork 
let num=[10, 20, 30, 45, 6, 80 ]
let newNum=num.map((a)=>a+10)
console.log(newNum); //1

let evenNumbers= num.filter((a)=>a%2===0)
console.log("even numbers:",evenNumbers); //2

let divideNumbers= evenNumbers.map((a)=>a/2)
console.log("data divided by 2:",divideNumbers); //3

//json data
let productlist=[
    {id:1, title:'p1', price:22},
    {id:2, title:'p2', price:11},
    {id:3, title:'p3', price:88},
]
productlist.map((a)=>console.log(a.title))
let aa=productlist.filter((a)=>a.price>20)
console.log(aa);

aa.map((a)=>console.log(a.title))















