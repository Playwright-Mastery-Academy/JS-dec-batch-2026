

// function declaration

function printValue() {
    console.log("playwright")
}

// printValue()

// function expression

const printValue = function() {
    console.log("playwright")
}

// printValue()
// console.log(printValue())
// Arrow Function

const printValue = () => console.log("playwright")


// printValue()





function add(a, b, c = 0) {
    console.log(a + b + c)
}

add(10 , 20) // 10 , 20

add(100, 300) // 100 300

add(500, 1000, 300) // 500 1000

add(1000, 1500, 2000)




// function add(a, b, c=0) {
//     //console.log(a + b + c)
//     if(c == 0) {
//         console.log(a * b)
//     } else {
//         console.log(a * b * c)
//     }
// }

// add(10, 20)

// add(5, 5, 5)

// function grabValues() {
//     // ['blue top', 'men tshirt', ect.....]

//     return ['blue top', 'men tshirt', ect.....]
// }



function add(a, b) {
    //multiply()
   const result = a + b
    return result
}

// // console.log(add(50, 100))

// // const result = add(50, 100)

// // console.log(result)

// const res = add(100, 50)

// console.log(res)


// // if(res < 150) {
// //     console.log("something")
// // }


const studentRecord = {
    studentOne:
    {
        firstName: "Priya",
        lastName: "Dharshini",
        age: "25",
        department: "CSE",
        subjectMarks: [["eng", 80], ["tamil", 95], ["maths", 90]]
    },
    studentTwo:
    {
        firstName: "Divya",
        lastName: "Dharshini",
        age: "24",
        department: "IT",
        subjectMarks: [90, 92, 80, 85]
    }
}

console.log(studentRecord.studentOne.subjectMarks[1][0])