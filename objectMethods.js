
// const obj = {
//     name: "playwright",
//     age: 7,
//     isPopular: true
// }

// Object.freeze(obj) // it does not allow add, modify, delete

// Object.seal(obj)  // it allows only modification

// obj.country = "USA" // add a new property

// obj.name = "cypress" // modify the value an existing property

// delete obj.isPopular // delete a property

// console.log(obj)

// [10, 30]

const obj = {
    name: "playwright",
    age: 7,
    isPopular: true,
    country: "USA"
}

// console.log(obj.name);

// console.log(obj["name"]);

for(const val in obj) {
    console.log(val)
    console.log(obj[val])
}

// for(const value of Object.keys(obj)) {
//     console.log(value)
// }

// for(const value of Object.values(obj)) {
//     console.log(value)
// }

// for(const value of Object.entries(obj)) {
//     console.log(value)
// }


// const obj = {
//     name: "playwright",
//     age: 7,
//     isPopular: true,
//     country: "USA"
// }

// const objOne = {
//     company: "microsoft"
// }

// const res = Object.assign(obj, objOne)

// console.log(res);

// 8610014943