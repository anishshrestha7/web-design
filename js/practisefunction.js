// function abc()  //function declare
// {
//     console.log("this is function")
// }
// abc() //calling a function

// function amy() //function declare
// {
//     console.log("her name is amy sis")
// }
// // amy() //calling a function


// // //function with argument & parameter
// // function greeting(a) //parameter
// // {
// //     console.log("good", a)
// // }
// // greeting("morning") //argument
// // greeting("evening")
// // greeting("night")


// // function greeting(a) // parameter
// // {
// //     console.log("good" ,a)
// // }
// // greeting("morning") //argument
// // greeting("evening")
// // greeting("night")

// function add(a ,b) 
// {
//     console.log(a +b)
// }
// add(2,3)

// function less(a,b)
// {
//     console.log(a-b)
// }
// less(12,6)

// function multi(a,b)
// {
//     console.log(a*b)
// }
// multi(4,3)

// function sum(a ,b) //parameter
// {
//     console.log(a+ b)
// }
// sum(3,5) //argument


// //function with default parameter
// function studentInfo(name='bib',roll=11)
// {
//     console.log(`hello i am ${name} and  roll number is ${roll}`)
// }
// studentInfo("anish",66)
// studentInfo()

// //function with return
// function tshirt(amount)
// {
//     return amount  //return vaneko receive matra garne
// }
// let a=tshirt(6000) 

// console.log(a >5000 ? "go and buy" : " take loan")

// function multi(a,b)
// {
//     return a*b
// }
// console.log(multi(3,5))


//classwork
//1

// function sum(a,b)
// {
//     console.log(a+b)
// }
// sum(3,5)

//2

// function oddEven(number)
// {
//     if(number%2==0)
//     {
//         return 'even'
//     }
//     else{return 'odd'}
// }
// console.log(oddEven(6))

// //3
// function convertToF(cel)
// {
//     return ((cel * 1.8)+32)

// }
// console.log(convertToF(20))

// //4
// //using function expression

// // const Area = function (length, width)
// // {
// //     return length * width
// // }
// // console.log(Area(10,2))

// // //4
// // //using arrow function

// // const area2 = (l , w) => l * w
// // console.log(area2(5,5))

// // es5
// // function expression (anonymous function)
// let abc=function (a)
//     {
//         return a+a
//     }
// console.log(abc(2))

// //es6
// //arrow function
// //single parameter
// let sum1=(a)=>a+a
// console.log(sum1(5))

// //multi parameter
// let sum2=(a,b)=>a+b
// console.log(sum2(5,6))

// //no parameter
// let d=()=>console.log("hello")
// d()

// //return value
// let sum12=(a)=>{return a+a}
// console.log(sum12(11))


// //function closure inner function le outer function ko variable access garnu sakcha
// function outer()
// {
//     let count=0;
//     return function inner()
//     {
//         count++
//         console.log(count)
//     }
// }
// let data=outer()
// data()
// data()

//bank account

// function bankaccount()
// {
//     let bal=100
//     return function dep(amt)
//     {
//         bal+=amt
//         console.log("new balance",bal)
//     }
// }
// let myaccount=bankaccount()
// myaccount(25) //125
// myaccount(50) //175

// function bankaccount()
// {
//     let bal=100
//     return function dep(amt)
//     {
//         bal+=amt
//         console.log("new balance",bal)
//     }
// }
// let myaccount=bankaccount()
// myaccount(50)
// myaccount(100)

//array object ascronous 
// function is vvi important

//practise arrow
// let sum123=(a,b)=>(a+b)
// console.log(sum123(4,6))

//array

// const myarr = [0,1,2,3,4,5]
// const myheros =["spidey", "superman"]

// const myarr2= new Array(1,2,3,4)

// console.log(myarr[1]);

//array methods
// myarr.push(6)
// myarr.push(7)
// myarr.pop()

// myarr.unshift(9)
// myarr.shift(9)

// console.log(myarr.includes(9));
// console.log(myarr.indexOf(2));

// const newarr = myarr.join()

// console.log(myarr);
// console.log(typeof newarr);

//slice, slpice

// console.log('a', myarr)

// const myn1 = myarr.slice(1,3)

// console.log(myn1);
// console.log("b",myarr);

// const myn2 = myarr.splice(1,3)
// console.log("c",myarr);

// console.log(myn2);


const product2 = {
    name: 'shirt',
    ['delivery-time'] : '1 day',
    rating:{
        stars:4.5,
        count: 87
    },
    fun: function () {
        console.log('function inside object'); //it is called method
        
    }
}
console.log(product2);
console.log(product2.name);
console.log(product2['name']);
console.log(product2['delivery-time']);

console.log(product2.rating.count);
product2.fun()
console.log(typeof console.log)











