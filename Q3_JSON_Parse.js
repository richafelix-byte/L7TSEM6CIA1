// Q3: Convert JSON into JavaScript Object

let student = '{"name":"Ravi","age":24}';

// Convert JSON string into JavaScript object
let obj = JSON.parse(student);

// Display the name
console.log(obj.name);