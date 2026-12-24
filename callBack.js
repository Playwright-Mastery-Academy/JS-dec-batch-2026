


function add(a, b) {
    return a + b
}

function sub(a, b) {
    return a - b
}

function multiply(a, b) {
    return a * b
}

// const result = multiply(10, 20)

// console.log(result);

function calculate(a, b, operation) {
    return operation(a, b)
}


const result = calculate(100, 200, multiply)

console.log(result);


// passing function as argument for another function

// A callback function is a  function that is passed as an argument to another function 