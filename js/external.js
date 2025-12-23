
// //console.log("hello log")
// /*console.warn("hello warn")
// console.error("hello error")
// console.info("hello info")*/

// //variables => storage for data
// var a //variable declare
// a=2 //assignment
// var b='anish';
// console.log(b,a);

// //es6(2015) let, const
// //var can be re-declared and re-assign
// //let can not be re-declared but can be re-assign
// //const can not be re-declared and re-assign

// var fname='anish'
// console.log(fname)
// var fname='shrestha'
// console.log(fname)

// let mname='kumar'
// console.log(mname)
// mname='upp'
// console.log(mname)

// const lname='kafle'
// console.log(lname)

// let age=20
// console.log(age) //20
// if(true)
// {
//     let age=17
//     console.log(age) //17
// }
// console.log(age) //20

//var global scope
//let const block scope


//data type in js
//primitive 
// string,number ,boolean, null, undefined ,Symbol ,bigInt

//non primitive 
// array object

// let a = 'sajan'
// console.log(typeof a)
// let b = 30
// console.log(typeof b)
// let c = true
// console.log(typeof c)
// let d = null //this is bug in javascript
// console.log(typeof d)
// let e
// console.log(typeof a)
// console.log(Symbol('sajan') == Symbol('sajan'))
// console.log(BigInt(12345678910111213141516))

// let friends=['sajan', 'aarambha', 'aarshav']
// console.log(typeof friends)
// //key: value
// let family={sir:'sajan', son1:'aarambha' ,son2:'aarshav'}
// console.log(typeof family)


// data type conversion
// implicit (automatic)
// console.log('2'+3)
// console.log('2'-3)
// console.log('2'*3)
// console.log('2'/3)

// //explicit (manually)
// console.log(Number('2') +3)
// console.log(parseFloat(3.6))
// console.log(parseInt(3.6))

// js operator
// 2+3 (operand operator operand)
// Arithmetic operator: +,-,*,/,%,++,--,**
// let a=3;let b=5;
// console.log(a+b)
// console.log(a-b)
// console.log(a/b)
// console.log(a*b)
// console.log(a%b)
// console.log(++a) //a=a+1 // 3+1 //4
// console.log(a--)
// console.log(a)
// console.log(a**b)  //3*3*3*3*3


//assignment operator =, +=, -=,*=, /=, %=
// let a, b
// a=2; b=1
// console.log(a+=b) //a=a+b //2+1
// console.log(a-=b) //a=a-b //3-1 //2
// console.log(a*=b)
// console.log(a/=b)
// console.log(a%=b)

// //comparision operator ==, ===, <, > , <= , >= ,!=
// console.log(2=='2') //only check value
// console.log(2==='2') // check both value and data type
// console.log(2>1) //true
// console.log(2<1) //false
// console.log(2>=2)
// console.log(2!=2)

// //ternary operator
// console.log(2>1 ? "its true": "its false")

//logical operator &&, ||, !
// console.log(true && true)
// console.log('admin'=='admin' && 'pass'=='pass')
// console.log('admin'=='admin1' && 'pass'=='pass')

// console.log('admin'=='admin' || 'pass1'=='pass')
// console.log(!true)
// console.log(!false)

// //control flow ( if ,else , else if, switch)
// let mark=50
// if( mark>=90 && mark <=100)
// {
//     console.log("A+")
// }
// else if(mark>=80 && mark <90)
// {
//     console.log("A")
// }
// else if(mark>=60 && mark <80)
// {
//     console.log("b")
// }
// else 
// {
//     console.log("fail")
// }


// console.log(new Date())
// console.log(new Date().getFullYear)
// console.log(new Date().getMonth() + 1)
// console.log(new Date().getDay() + 1)

// let day = new Date().getDay()+1
// switch (day) {
//     case 1: console.log("today is sunday"); break
//     case 2: console.log("today is mon"); break
//     case 3: console.log("today is tue"); break
//     case 4: console.log("today is wed"); break
//     case 5: console.log("today is thr"); break
//     case 6: console.log("today is fri"); break
//     default: console.log ("unknown day")
// }

//loop (for loop, while, do while,for in, for of)
// for(let a=1; a<=5; a++)
// {
//     if(a==3)
//     {
//         console.log("day 3")
//         continue
//         //break
//     }
//     console.log("for loop",a)
// }

// // let pass=''
// // while(pass !=='pass')
// // {
// //     pass=prompt("enter password")
// // }
// // console.log("login")

// let aa=1
// while(aa<5)
// {
//     console.log(aa)
//     aa++
// }

// let d=5
// do
// {
//     console.log(d)
//     d++
// } while(d<5)

//     let fruits=['apple','ball', 'cat']
//     for(let a of fruits)
//     {
//         console.log(a)
//     }
//     for(let a in fruits)
//     {
//         console.log(a)
//     }