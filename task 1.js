let dob = new Date("2001-12-15");

let today = new Date();

let age = today.getFullYear() - dob.getFullYear();

console.log("Employee Age: " + age + " Years");