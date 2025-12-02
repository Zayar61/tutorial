//arithemetic operator
let a = 10
let b = 7
console.log(a, b, a * b)
console.log('sum', a + b)
console.log(a - b)
console.log(a * b)
console.log(a / b)
console.log(a % b)
a++  //a = a + 1
console.log(a)
b--  //b = b - 1
console.log(b)




//logical operato => Boolean
console.log(3 > 1 && 1 > 0 && 10 % 2 == 0)   //true
console.log(3 > 1 && 1 < 0 && 10 % 2 == 0) 





//comparison operator => Boolean
let c = 5
let d = "5"
console.log(c == d)
console.log("c", typeof c)
console.log("d", typeof d)
console.log( c == d)  //value only
console.log( c === d) //datatype & value
console.log(c != d)
let e = 2
let f = 5
console.log( e != f)
console.log( e > f)
console.log( e < f)
console.log( e >= f)
console.log( e <= f)
//assignment operator
console.log('--assignment--')
let g = 15
g += 2 //g = g + 2
g -= 2
g *= 2
g /= 3
g %= 5
g += 3
console.log(g)


//condition operator
//tenary operator
// condition ? conditionIfTrue : conditionIfFalse
console.log('--conditinal--')
console.log(3 >4 ? ' 3 is greater' : '4 is greater')
console.log( 4 %2== 0 ? 'even' : 'odd')