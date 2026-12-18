

// const automationTools = ["selenium", "cypress", "playwright", "Testcafe", "Night watch", "QTP"]

// array.push() - add new values to the end of the array

// automationTools.push("UFT", "puppeter", [20 ,10])

// array.unshift() - add new values to the beginning of the array

// automationTools.unshift("UFT", "Puppeter")

// array.pop() - Removes last value

// automationTools.pop()

// array.shift() - Removes first value

// automationTools.shift()

// array.includes() - checks value exists or not

// console.log(automationTools.includes("Playwright"))

// if(automationTools.includes("Playwright")) {

// } else {

// }

// const automationTools = ["selenium", "cypress", "playwright", "Testcafe", "Night watch", "QTP"]

// const legacyTools = ["UFT", "Puppeter"]

// array.indexOf() - Finds index value

// console.log(automationTools.indexOf("Playwright"))

// if(automationTools.indexOf("Playwright") > 0) {

// } else {

// }

// concat - merges array

// console.log(automationTools.concat(legacyTools))

// const result = automationTools.concat(legacyTools)
// console.log(result)

// console.log(automationTools)

// const automationTools = ["selenium", "cypress", "playwright", "Testcafe", "Night watch", "QTP"]

// // array.reverse() - reverse an array value

// console.log(automationTools.reverse())

// array.flat() - flattern an array

const num = [10, [20, [30, [40, [50, [60, [70, [80, [90, [100]]]]]]]]]] // num[1]

// [10, 20, [30, 40], 50, [60, 70]]

const numOne = [10, 20, [30, [40]], 50, [60, 70], [80, 90], [100]]

// console.log(num.flat(9))

// console.log(num.flat(Infinity))

// console.log(numOne.flat())

// array.slice() - slice the values based on starting index and ending index

// const automationTools = ["selenium", "cypress", "playwright", "Testcafe", "Night watch", "QTP"]

// console.log(automationTools.slice(0, 1))

// console.log(automationTools.slice(3, 6))

// array.splice() - add, modify, delete

// automationTools.splice(0, 2, "legacyTool", "modern Tool")

// console.log(automationTools)

// array.map() - it transforms array values

// const num = [10, 20, 30, 40, 50]

// const result = num.map(val => val * 10)// [ 100. 200, 300, 400, 500]

// console.log(result)

// const res = automationTools.map(v => v.toUpperCase())

// console.log(res);

// array.filter() - filter an array values

// const num = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]

// const res = num.filter(v => v > 50)

// console.log(res);

// const res = num.find(v => v > 50)

// console.log(res);


// const result = num.findIndex(v => v > 50)

// console.log(result);


// const num = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]

// const str = "abcd"

// const res = num.every(val => val > 10)

// console.log(res)


// const res = num.some(val => val > 100)

// console.log(res)


// console.log(Array.isArray(str))

// if(Array.isArray(num)) {

// } else {

// }


// const num = [30, 40, 50, 60, 70, 10, 20, 80, 90, 100]


// const res = num.sort((a, b) => a - b) // ascending

// const res = num.sort((a, b) => b - a) // descending

// console.log(res)


const automationTools = ["selenium", "cypress", "playwright", "Testcafe", "Night watch", "QTP"]

// for(const value of automationTools.keys()) {
//     console.log(value)
// }


// for(const value of automationTools.values()) {
//     console.log(value)
// }


// for(const value of automationTools.entries()) {
//     console.log(value)
// }
