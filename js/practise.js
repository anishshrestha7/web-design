//console.log("hello log")
/*console.warn("hello warn")
console.error("hello error")
console.info("hello info")*/

// //variables for storaging data
// var a //variable declare
// a=2 //assignment
// var b='sajan';
// console.log(b,a);

//es6 (2015) let,const
//var can be re-declared and re-assign
//let can not be  re-declare but can be re-assign
//const can not be re declared and re-assign

// var fname='sajan'
// console.log(fname)
// var fname='sagar'
// console.log(fname)

// let mname='kumar'
// console.log(mname)
//  mname='upp'
// console.log(mname)

// const lname='kafle'
// console.log(lname) 

// var age='20'
// console.log(age) //20
// if(true)
// {
//     var age='17'
//     console.log(age) //17
// }
// console.log(age) //20

//var global scope
//let const block scope

//data type in js
//primitive   string, number, boolean, null, undefined, Symbol, BigInt
//non primitive array object

// let a = 'sajan'
// console.log(typeof a)

// let b = 9
// console.log(typeof b)

// let c = false
// console.log(typeof c)

// let d = null //this is a bug in java script
// console.log(typeof d)

// let e
// console.log(typeof e)

// console.log(Symbol('sajan') == Symbol('sajan'))

// console.log(BigInt(12345678910111213141516))

// let friends=['sajan', 'aarambha','aarsav']
// console.log(typeof friends)

// let family={sir:'sajan', son1:'aarambha', son2: 'aarsav'}  //key: value  //revision done
// console.log(typeof family)

//data type conversion
//implicit (automatic)

// console.log('2'+3)
// console.log('2'-3)
// console.log('2'/3)
// console.log('2'*3)
// // //explicit (manually)

// console.log(Number('2') +3)
// console.log(parseInt(3.6))
// console.log(parseFloat(3.6))

// js operator
// 2+3 (operand operatior operand)
// arithmetic operations: + , - , * , / , % , ++, --, **
// let a=3; b=5;
// console.log(a+b)
// console.log(a-b)
// console.log(a/b)
// console.log(a*b)
// console.log(a%b)
// console.log(++a) // a=a+1 3+1 4
// console.log(a--)
// console.log(a)
// console.log(a**b) // 3*3*3*3*3

// // assignment operator =, +=, -=, *=, /=,  %=,
// let a,b
// a=2; b=1
// console.log(a+=b) //a=a+b //3
// console.log(a-=b) //2
// console.log(a*=b) //2
// console.log(a/=b) //2
// console.log(a%=b)  //0  //revision done

// //comparision operator ==,===,< ,> ,<=, >=, !=
// console.log(2=='2') //only check value
// console.log(2==='2') //check both value and data type
// console.log(2>1) //true
// console.log(2<1) //false
// console.log(2!=2) //false

// //ternary operator
// console.log(2<1 ? "its true": "its false")

// //logical operator  &&, ||, ! //(and ,or, not)
// console.log('admin'=='admin' && 'pass'=='pass')
// console.log('admin'=='admin1' && 'pass'=='pass')

// console.log('admin'=='admin' || 'pass1'=='pass')
// console.log(!true)
// console.log(!false)


// //control flow (if ,else ,else if, switch)
// let mark=50
// if (mark>=90 && mark <=100)
// {
//     console.log("A+")
// }
// else if(mark>=80 && mark<90)
//     {
//     console.log("A")
// }
// else if (mark>=60 && mark<80)
// {
//     console.log("b")
// }
// else(mark<60)
// {
//     console.log("fail")
// }


// console.log(new Date())
// console.log(new Date().getFullYear())
// console.log(new Date().getMonth()+1)
// console.log(new Date().getDay()+1)

// let day= new Date().getDay()+1
// switch(day)
// {
//     case 1: console.log("today is sunday") ;break
//     case 2: console.log("today is mon");break
//     case 3: console.log("today is tue");break
//     case 4: console.log("today is wed");break
//     case 5: console.log("today is thu");break
//     case 6: console.log("today is fri");break
//     default: console.log("unknowns day")
// }


//loop (for loop, while , do while, for in, for of)
for(let a=1; a<=5; a++)
{
    if(a==3)
    {
        console.log("day 3")
        // continue
        // break
    }
    console.log("for loop", a)
}

// let pass=' '
// while(pass !=='pass')
// {
//     pass=prompt('enter password')
// }
// console.log("login")

let aa=1
while(aa<5)
{
    console.log(aa)
    aa++
}

let d=5
do
{
    console.log(d)
    d++
}
while(d<5)



    let fruits=['apple', 'ball', 'cat']
    for(let a of fruits)
    {
        console.log(a)
    }

    for(let a in fruits)
    {
        console.log(a)
    }





