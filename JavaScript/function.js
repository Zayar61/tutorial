/* console.log('the sum is', 3 + 4)
console.log('the sum is', 4 + 5)
console.log('the sum is', 3 + 2) */
function hello(){
    console.log("Hello World")
}
hello()

function greet(name){
    console.log(name + " says HELLO")
}
greet("alice")

/* console.log('hello'+'world')
console.log(3 + 3 + 'world')
console.log('Hello'+ 3 +3) */
greet("John")

function sum( num1 , num2){
    console.log('num1', num2)
}
sum(1)


const ahello = () => console.log("Hello World")
ahello()

const agreet = name => console.log(name + "says HELLO")

agreet("Alice")

const asum = (num1 = 0,num2 = 0)=> num1 + num2
console.log(asum(4));

(function(){
    console.log('hello')
})()
