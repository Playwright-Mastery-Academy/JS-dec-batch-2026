
// dynamic data types 

// i) Primitive Data Types

// 1) string
// 2) number
// 3) boolean
// 4) null
// 5) undefined

// ii) Non-Primitive Data Types or reference data types

// 1) Array
// 2) Object
// 3) Function



// // string

// const value = "Playwright Automation with JavaScript" // string data type

// // number

// const num = 100.3434 // number data type

// // boolean

// const isPopular = false // boolean data type = true or false


// // null

// let nullValue = null // null data type - nothing

// nullValue = "Playwright Automation with JavaScript" // update the values


// // undefined

// let automation; // undefined data type - nothing


// console.log(value)
// console.log(num)
// console.log(isPopular)
// console.log(nullValue)
// console.log(automation)


// ii) Non-Primitive Data Types or reference data types


// 1) Array
//                          0           1    2     3        4          5         6         7         8
 //const automationTools = ["playwright", 6, true, null, undefined, "cypress", "selenium", [22, 33], false, {name: "cypress"}] // array data type
//                                                                                         // 0 1
// //console.log(automationTools)
// console.log(automationTools[5])
// console.log(automationTools[0])
// console.log(automationTools[6])
// console.log(automationTools[7][0], automationTools[7][1])

// console.log(automationTools[9])

// console.log(automationTools) // 9



// Object


// const automationTools = {
//     name: "playwright",
//     age: 6,
//     isPopular: true,
//     company: "microsoft",
//     country: "USA",
//     arr: ["selenium", "cypress"],
//     obj: {
//         newValue: "Night Watch",
//         age: 8
//     }
// }

// // dot notation

// console.log(automationTools.name) // static
// console.log(automationTools.arr[0])
// console.log(automationTools.obj.newValue)
// // console.log(automationTools.age)
// // console.log(automationTools.isPopular)
// // console.log(automationTools.company)
// // console.log(automationTools.country)

// // bracket notation
// console.log(automationTools["name"]) // dynamic
// console.log(automationTools["arr"][1])
// console.log(automationTools["obj"]["age"])
// console.log(automationTools["age"])


// resuability

function printValue() {
    console.log('Playwright Automation with JavaScript')
}


function printValue() {
    console.log('new Value')
}


printValue()

printValue()

printValue()

printValue()

printValue()



// Object

const persons = {
    personOne: {
        fname: "Aravind",
        lNmae: "Purusothaman",
        age: 30,
    }, 
    personTwo: {
        fname: "John",
        lNmae: "Doe",
        age: 25,    
    },
    personThree: {
        fname: "Jane",
        lNmae: "Doe",
        age: 28
    }
}


const array = ["aravind", "purusothaman", 30, "address", "cbe"]


function printObj () {
    console.log(persons.personOne.fname)
}


printObj()