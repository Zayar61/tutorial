let person = new Object()
console.log(person)

person.firstname = "John"
person.lastname = "Smith"
person.greet = function() {
    return "John Smith says HELLO"
}

console.log(person)
console.log(person.firstname)
console.log(person.lastname)
console.log(person.greet())

let student = {
    name: "Sam",
    age: 20,
    address: {no:1, street: "Bagan Street", city: "Mandalay"},
    hobbies: ['cooking', 'shopping', 'cooking'],
    "ht" : "Yangon",
    greet: function(){
        return "Sam says HELLO"
    }
}

console.log(student)
console.log(student.name)
console.log(student.age)
console.log(student.greet())
console.log(student.address)
console.log(student.address.street)
console.log(student.address["ht"])
console.log(student.hobbies)
console.log(student.hobbies[1])
