// The for in statement loops through the properties of an object

const person = {fname:"John", lname:"Doe", age:25}; 

let txt = "";
for (let x in person) {
  console.log(x)
  console.log(person[x])
  txt += person[x] + " ";
}
console.log(txt)