

const arr = ["Aravind", "Purusothaman", 29, "Aks Nagar", "Cbe", "641031"]


// const [fname, lname, ...remainingValues] = arr // rest parameter

// // console.log(fname);
// // console.log(lname);
// // console.log(remainingValues);


// console.log(...arr); // spread operator



function printValue(...a) {  // rest parameter ['Aravind', 'Purusothaman', 29, 'Aks Nagar', 'Cbe', '641031']
    console.log(a);  
}


printValue(arr)  // spread operator // 'Aravind', 'Purusothaman', 29, 'Aks Nagar', 'Cbe', '641031'