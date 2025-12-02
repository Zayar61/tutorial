//instantiate array
let arr = new Array('one', true, '12', false, 12345)
console.log(arr)
console.log(arr.length)
console.log(arr[2])

let fruits = ['apple','orange','mango','grapes']
console.log(fruits)
console.log(typeof fruits)
console.log(Array.isArray(fruits))
let name = "John"
console.log(Array.isArray(name))
fruits.push("strawberry","watermelon")
console.log(fruits)

fruits.unshift("durine")
console.log(fruits)

fruits.pop()
console.log(fruits)

fruits.shift()
console.log(fruits)

console.log(fruits.slice(2,4))

console.log(fruits.splice(2,4))//fruits.splice('start','count')

//pure function
//inpure function


fruits.push('banana')
console.log(fruits)

fruits.sort()
console.log(fruits)

let num = [1, 2, 100, 50, 20]
num.sort()
console.log(num)

let arr1 = [
    ['one', 'two'],
    [
        ['three']
    ]
]
console.log(arr1)
console.log(arr1.flat())

let item = ['pen','book','laptop','phone']
console.log(item)

/* for(let i = 0; i < 4; i++){
    console.log(item[i])
}
 */

item.forEach(item => console.log(item))

$newItem = item.map(function(item){
    return item.toUpperCase();
})
console.log($newItem)

let greet = "hello how are you ?"
console.log(greet.split(' '))
console.log(greet.split('a'))