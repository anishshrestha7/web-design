// //function declared
// function abc()
// {
//     console.log('this is function')
// }
// //calling a function
// abc()

// //function with argument and parameter
// function greetings(a) //parameter
// {
//     console.log("good",a)
// }
// greetings('morning') //argument
// greetings('afternoon')
// greetings('night')

// function math(a, b)
// {
//     console.log(a+b)
// }
// math(4, 5)

// //function with default parameter
// function studentinfo(name='bin', roll=22)
// {
//     console.log(`hello i am ${name} and roll no is ${roll}`)
// }
// studentinfo('sajan', 44)
// studentinfo('sagar')
// studentinfo()


// //function with return
// function tshirt(amount)
// {
//     return amount
// }
// let a=tshirt(6000)
// console.log(a > 5000 ? "went to shop":"loan")

// function sum(a)
// {
//     return a+a
// }
// console.log(sum(3))

// function multi(a, b)
// {
//     return a*b
// }
// console.log(multi(3,5))


// function multi(a, b)
// {
//     return a*b
// }
// console.log(multi(3,5))


//class work
//1

// function sum(num1, num2)
// {
//     return (num1+num2)
// }
// console.log(sum(10 ,15))
// //classwork
// //1.5

// function sub(a,b)
// {
//     console.log(a-b)
// }
// sub(6,2)
//done

// //2

// function oddeven(n)
// {
// if(n%2==0)
// {
//     return 'even'
// }
// else {return "odd"}}   
//     console.log(oddeven(5))

//     //practise oddeven1

//     function oddeven2(n1)
//     {
//         if(n1%2==0)
//             return "even"
//         else{ return "odd"}
//     }
//     console.log(oddeven2(6))
//done

//practise 
//3

// function converttof(celcius)
// {
//     return ((celcius* 1.8)+32)
// }
// console.log(converttof(20))

//4 practise
//function expression

// function area(a,b)
// {
//     return(a*b)
// }
// console.log(area(5,2))

// // // using arrow function

// const area1 = (a,b) => a * b
// console.log(area1(6,4))

// //es5
// //function expression (anonyomous function)
// let abc1=function (a)
// {
//     return a+a
// }
// console.log(abc1(3))

// //es6 arrow function
// //single parameter
// let sum1=(a)=>a+a
// console.log(sum1(3))
// //multi parameter
// let sum2=(a,b)=> a+b
// console.log(sum2(3,4))
// //no parameter
// let d=()=>console.log("hello")
// d()
// //return value
// let sum11=(a)=>{return a+a}
// console.log(sum11(33))


// //function closure // inner function lai outer function  ko variable access garcha
// function outer()
// {
//     let count=0;
//     return function inner ()
//     {
//         count++
//         console.log(count)
//     }
// }
// let data=outer()
// data()
// data()


// function bankaccount()
// {
//     let bal=100
//     return function dep1(amt1)
//     {
//         bal+=amt1
//         console.log("new balance", bal)
//     }
// }
// let myaccount=bankaccount()
// myaccount(50) //150
// myaccount(100) //250

function bankaccount()
{
    let balance=1000
    return function deposit(amount)
    {
        balance+=amount
        console.log("your new balance is",balance);
    }
}
let myaccount=bankaccount()
myaccount(500) //1500
myaccount(1000) //2500

